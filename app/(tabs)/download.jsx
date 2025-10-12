import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Button,
  StyleSheet,
  Alert,
  Linking,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import Header from '../../components/header';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import * as FileSystem from 'expo-file-system';
import { RadioButton } from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
} from 'firebase/firestore';
import { db } from '../../config/FirebaseConfig';
import { SafeAreaView } from 'react-native-safe-area-context';

const Download = () => {
  // -- User inputs --
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [soilType, setSoilType] = useState('');
  const [soilDensity, setSoilDensity] = useState('');
  const [number, setNumber] = useState('');
  const [mandal, setMandal] = useState('');
  const [stateName, setStateName] = useState('');
  const [dateTested, setDateTested] = useState('');
  const [showDateTestedPicker, setShowDateTestedPicker] = useState(false);
  const [cropType, setCropType] = useState('');
  const [equipmentUsed, setEquipmentUsed] = useState('');
  const [reportGenerated, setReportGenerated] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [showReportGeneratedPicker, setShowReportGeneratedPicker] = useState(false);

  // -- Query controls --
  const [queryType, setQueryType] = useState('docId');
  const [docId, setDocId] = useState('');
  const [startDate, setStartDate] = useState('');
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [endDate, setEndDate] = useState('');
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);
  const [n, setN] = useState('1');

  // -- PDF filename --
  const [pdfName, setPdfName] = useState('SoilHealthCard.pdf');

  // -- Loading state --
  const [loading, setLoading] = useState(false);

  // -- Web fallback --
  const webVersionUrl = 'https://mysource0.github.io/think-kisan-prototype1/download_pdf.html';
  const tryWebVersion = () =>
    Linking.openURL(webVersionUrl).catch(() => Alert.alert('Error','Cannot open web version'));

  // -- Generic date handler --
  const handleDateChange = (setter, showSetter) => (_, date) => {
    showSetter(false);
    if (date) setter(date.toISOString().split('T')[0]);
  };

  // -- Main PDF generation --
  const generatePdf = async () => {
    setLoading(true);
    let data = {};
    let header = '';

    try {
      if (queryType === 'docId') {
        if (!docId.trim()) {
          setLoading(false);
          return Alert.alert('Error','Enter a Document ID');
        }
        const snap = await getDoc(doc(db,'SensorData',docId));
        if (snap.exists()) {
          data = snap.data();
          header = `Record for ID ${docId}`;
        } else {
          setLoading(false);
          Alert.alert('Warning','No document found—using defaults');
        }
      }
      else if (queryType === 'dateRange') {
        if (!startDate || !endDate) {
          setLoading(false);
          return Alert.alert('Error','Select both dates');
        }
        const s = Math.floor(new Date(startDate).getTime()/1000).toString();
        const e = Math.floor(new Date(endDate).getTime()/1000).toString();
        if (s > e) {
          setLoading(false);
          return Alert.alert('Error','Start must be ≤ End');
        }
        const q = query(collection(db,'SensorData'),
                        where('__name__','>=',s),
                        where('__name__','<=',e));
        const snap = await getDocs(q);
        if (!snap.empty) {
          const arr = snap.docs.map(d=>d.data());
          header = `Average ${startDate}–${endDate}`;
          data = arr.reduce((acc,curr)=>{
            Object.entries(curr).forEach(([k,v])=> acc[k]=(acc[k]||0)+v );
            return acc;
          }, {});
          Object.keys(data).forEach(k=> data[k]= data[k]/arr.length );
        } else {
          setLoading(false);
          Alert.alert('Warning','No data in range—using defaults');
        }
      }
      else {
        const count = parseInt(n);
        if (!count||count<1) {
          setLoading(false);
          return Alert.alert('Error','Invalid N');
        }
        const q = query(collection(db,'SensorData'),
                        orderBy('__name__','desc'),
                        limit(count));
        const snap = await getDocs(q);
        if (!snap.empty) {
          const arr = snap.docs.map(d=>d.data());
          header = `Last ${count} records avg`;
          data = arr.reduce((acc,curr)=>{
            Object.entries(curr).forEach(([k,v])=> acc[k]=(acc[k]||0)+v );
            return acc;
          }, {});
          Object.keys(data).forEach(k=> data[k]= data[k]/arr.length );
        } else {
          setLoading(false);
          Alert.alert('Warning','No records found—using defaults');
        }
      }
    } catch (err) {
      console.error('Firestore error', err);
      setLoading(false);
      return Alert.alert('Error','Data fetch failed');
    }

    // Fallback defaults
    const {
      Moisture=0, Temperature=0, pH=0,
      Nitrogen=0, Phosphorus=0, Potassium=0,
      EC=0, RSSI=0
    } = data;

    // Build HTML
    const html = `
<html>
<head>
  <style>
    body {
      font-family: 'Helvetica Neue', Arial, sans-serif;
      padding: 40px 30px;
      background-color: #f5f6f5;
      color: #333;
      line-height: 1.5;
      max-width: 900px;
      margin: 0 auto;
    }
    .header {
      text-align: center;
      margin-bottom: 30px;
      padding-bottom: 15px;
      border-bottom: 2px solid #e0e0e0;
    }
    .header h1 {
      margin: 0;
      font-size: 28px;
      font-weight: 700;
      color: #1a3c34;
      text-transform: uppercase;
      letter-spacing: 1.2px;
    }
    .header img {
      position: absolute;
      top: 10px;
      right: 10px;
      width: 80px;
      height: auto;
      opacity: 0.9;
    }
    .section-title {
      font-size: 20px;
      font-weight: 600;
      color: #1a3c34;
      margin: 20px 0 10px;
      padding-bottom: 8px;
      border-bottom: 2px solid #4CAF50;
      text-transform: uppercase;
    }
    .table-container {
      background: #fff;
      border-radius: 10px;
      box-shadow: 0 3px 10px rgba(0,0,0,0.1);
      overflow: hidden;
      margin-bottom: 20px;
      border: 1px solid #e0e0e0;
    }
    table {
      width: 100%;
      border-collapse: separate;
      border-spacing: 0;
    }
    th, td {
      padding: 12px 15px;
      text-align: left;
      border-bottom: 1px solid #e8ecef;
      font-size: 14px;
    }
    th {
      background-color: #4CAF50;
      color: #fff;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    td {
      background-color: #fafafa;
    }
    tr:last-child td {
      border-bottom: none;
    }
    tr:first-child th:first-child {
      border-top-left-radius: 10px;
    }
    tr:first-child th:last-child {
      border-top-right-radius: 10px;
    }
    tr:last-child td:first-child {
      border-bottom-left-radius: 10px;
    }
    tr:last-child td:last-child {
      border-bottom-right-radius: 10px;
    }
    .footer {
      text-align: center;
      margin-top: 20px;
      font-size: 12px;
      color: #666;
      border-top: 1px solid #e0e0e0;
      padding-top: 15px;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>Soil Health Card</h1>
    <img src="https://mysource0.github.io/think-kisan-prototype1/think_kisan_logo.png" alt="Logo" />
  </div>
  
  <div class="section-title">User Details</div>
  <div class="table-container">
    <table>
      <tr>
        <th>Name</th><td>${name||'N/A'}</td>
        <th>Location</th><td>${location||'N/A'}</td>
      </tr>
      <tr>
        <th>Soil Type</th><td>${soilType||'N/A'}</td>
        <th>Density</th><td>${soilDensity||'N/A'}</td>
      </tr>
      <tr>
        <th>Number</th><td>${number||'N/A'}</td>
        <th>Mandal</th><td>${mandal||'N/A'}</td>
      </tr>
      <tr>
        <th>State</th><td>${stateName||'N/A'}</td>
        <th>Date Tested</th><td>${dateTested||'N/A'}</td>
      </tr>
      <tr>
        <th>Crop</th><td>${cropType||'N/A'}</td>
        <th>Equipment</th><td>${equipmentUsed||'N/A'}</td>
      </tr>
      <tr>
        <th>Report Generated</th><td colspan="3">${reportGenerated}</td>
      </tr>
    </table>
  </div>
  
  <div class="section-title">${header}</div>
  <div class="table-container">
    <table>
      <tr>
        <th>Element</th>
        <th>Value</th>
        <th>Unit</th>
        <th>Range</th>
      </tr>
      <tr>
        <td>Moisture</td>
        <td>${Moisture.toFixed(2)}</td>
        <td>%</td>
        <td></td>
      </tr>
      <tr>
        <td>Temperature</td>
        <td>${Temperature.toFixed(2)}</td>
        <td>°C</td>
        <td></td>
      </tr>
      <tr>
        <td>pH</td>
        <td>${pH.toFixed(2)}</td>
        <td>-</td>
        <td></td>
      </tr>
      <tr>
        <td>Nitrogen</td>
        <td>${Nitrogen.toFixed(2)}</td>
        <td>kg/ha</td>
        <td></td>
      </tr>
      <tr>
        <td>Phosphorus</td>
        <td>${Phosphorus.toFixed(2)}</td>
        <td>kg/ha</td>
        <td></td>
      </tr>
      <tr>
        <td>Potassium</td>
        <td>${Potassium.toFixed(2)}</td>
        <td>kg/ha</td>
        <td></td>
      </tr>
      <tr>
        <td>EC</td>
        <td>${EC.toFixed(2)}</td>
        <td>dS/m</td>
        <td></td>
      </tr>
      <tr>
        <td>RSSI</td>
        <td>${RSSI.toFixed(2)}</td>
        <td>dBm</td>
        <td></td>
      </tr>
    </table>
  </div>
  <div class="footer">
    Generated by Think Kisan | For agricultural use only
  </div>
</body>
</html>
`;

    try {
      const { uri } = await Print.printToFileAsync({ html });
      const filename = pdfName.endsWith('.pdf') ? pdfName : `${pdfName}.pdf`;
      const dest = FileSystem.documentDirectory + filename;
      await FileSystem.moveAsync({ from: uri, to: dest });
      await Sharing.shareAsync(dest);
      Alert.alert('Success', `Saved as ${filename}`);
    } catch (err) {
      console.error('PDF error', err);
      Alert.alert('Error','PDF generation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Header name="Generate Report" style={{ marginTop: 10 }} />   
             <Text style={styles.section}>User Details</Text>
        {[
          ['Name', name, setName],
          ['Location', location, setLocation],
          ['Soil Type', soilType, setSoilType],
          ['Soil Density', soilDensity, setSoilDensity],
          ['Number', number, setNumber],
          ['Mandal', mandal, setMandal],
          ['State', stateName, setStateName],
        ].map(([label, val, fn]) => (
          <TextInput
            key={label}
            style={styles.input}
            placeholder={label}
            value={val}
            onChangeText={fn}
          />
        ))}

        <View style={styles.dateContainer}>
          <Text>Date Tested</Text>
          <TouchableOpacity onPress={() => setShowDateTestedPicker(true)}>
            <Text style={styles.dateText}>{dateTested || 'Select Date'}</Text>
          </TouchableOpacity>
          {showDateTestedPicker && (
            <DateTimePicker
              value={dateTested ? new Date(dateTested) : new Date()}
              mode="date"
              display="default"
              onChange={handleDateChange(setDateTested, setShowDateTestedPicker)}
            />
          )}
        </View>

        <TextInput
          style={styles.input}
          placeholder="Crop Type"
          value={cropType}
          onChangeText={setCropType}
        />
        <TextInput
          style={styles.input}
          placeholder="Equipment Used"
          value={equipmentUsed}
          onChangeText={setEquipmentUsed}
        />

        <View style={styles.dateContainer}>
          <Text>Report Generated</Text>
          <TouchableOpacity onPress={() => setShowReportGeneratedPicker(true)}>
            <Text style={styles.dateText}>{reportGenerated}</Text>
          </TouchableOpacity>
          {showReportGeneratedPicker && (
            <DateTimePicker
              value={new Date(reportGenerated)}
              mode="date"
              display="default"
              onChange={handleDateChange(setReportGenerated, setShowReportGeneratedPicker)}
            />
          )}
        </View>

        <Text style={styles.section}>Select Data Query Type</Text>
        <RadioButton.Group value={queryType} onValueChange={setQueryType}>
          <View style={styles.radio}>
            <RadioButton value="docId" />
            <Text>By Document ID</Text>
          </View>
          <View style={styles.radio}>
            <RadioButton value="dateRange" />
            <Text>Date Range</Text>
          </View>
          <View style={styles.radio}>
            <RadioButton value="lastN" />
            <Text>Last N Records</Text>
          </View>
        </RadioButton.Group>

        {queryType === 'docId' && (
          <TextInput
            style={styles.input}
            placeholder="Document ID"
            value={docId}
            onChangeText={setDocId}
            keyboardType="numeric"
          />
        )}
        {queryType === 'dateRange' && (
          <>
            <View style={styles.dateContainer}>
              <Text>Start Date</Text>
              <TouchableOpacity onPress={() => setShowStartDatePicker(true)}>
                <Text style={styles.dateText}>{startDate || 'Select Date'}</Text>
              </TouchableOpacity>
              {showStartDatePicker && (
                <DateTimePicker
                  value={startDate ? new Date(startDate) : new Date()}
                  mode="date"
                  display="default"
                  onChange={handleDateChange(setStartDate, setShowStartDatePicker)}
                />
              )}
            </View>
            <View style={styles.dateContainer}>
              <Text>End Date</Text>
              <TouchableOpacity onPress={() => setShowEndDatePicker(true)}>
                <Text style={styles.dateText}>{endDate || 'Select Date'}</Text>
              </TouchableOpacity>
              {showEndDatePicker && (
                <DateTimePicker
                  value={endDate ? new Date(endDate) : new Date()}
                  mode="date"
                  display="default"
                  onChange={handleDateChange(setEndDate, setShowEndDatePicker)}
                />
              )}
            </View>
          </>
        )}
        {queryType === 'lastN' && (
          <TextInput
            style={styles.input}
            placeholder="N"
            value={n}
            onChangeText={setN}
            keyboardType="numeric"
          />
        )}

        <Text style={styles.section}>PDF Filename</Text>
        <TextInput
          style={styles.input}
          placeholder="PDF Name"
          value={pdfName}
          onChangeText={setPdfName}
        />

        <TouchableOpacity
          style={styles.generateButton}
          onPress={generatePdf}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator size="large" color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Generate PDF</Text>
          )}
        </TouchableOpacity>
        <View style={{ height: 10 }} />
        <Button title="Try Web Version" onPress={tryWebVersion} />
        <View style={{ height: 250 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default Download;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: 'lightgreen' },
  section: { fontSize: 18, fontWeight: 'bold', marginTop: 20, marginBottom: 10 },
  input: { height: 40, borderColor: '#888', borderWidth: 1, marginBottom: 10, paddingHorizontal: 8, borderRadius: 5, fontWeight:'bold' },
  dateContainer: { marginBottom: 10 },
  dateText: { height: 40, borderColor: '#888', borderWidth: 1, paddingHorizontal: 8, borderRadius: 5, textAlignVertical: 'center' },
  radio: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  generateButton: {
    backgroundColor: '#007BFF',
    padding: 12,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});