// =====================================================
// STOCK AWAL
// =====================================================

let alumStock = 19500;
let sodaStock = 15000;
let causticStock = 7000;

let alumOutstanding = 5050;
let sodaOutstanding = 0;
let causticOutstanding = 0;

// =====================================================
// MASTER DATA
// =====================================================

const chemicalData = {

  alum:{
    name:"ALUM",
    safetyStock:18000,
    criticalStock:13500
  },

  soda:{
    name:"SODA ASH",
    safetyStock:18000,
    criticalStock:13500
  },

  caustic:{
    name:"CAUSTIC SODA",
    safetyStock:12000,
    criticalStock:8000
  }

};

// =====================================================
// DATA CHART
// =====================================================

let labels = [];
let alumData = [];
let sodaData = [];
let causticData = [];

// =====================================================
// MONTHLY DATA HISTORIS
// =====================================================

let monthlyLabels = [

  "Jan 2025",
  "Feb 2025",
  "Mar 2025",
  "Apr 2025",
  "Mei 2025",
  "Jun 2025",
  "Jul 2025",
  "Agu 2025",
  "Sep 2025",
  "Okt 2025",
  "Nov 2025",
  "Des 2025",

  "Jan 2026",
  "Feb 2026",
  "Mar 2026",
  "Apr 2026"

];

let monthlyAlum = [

  4450,
  3250,
  4050,
  4850,
  3800,
  4725,
  4100,
  3750,
  4125,
  4400,
  4600,
  8125,

  5100,
  4125,
  2300,
  11200

];

let monthlySoda = [

  3400,
  2050,
  3350,
  3050,
  2600,
  4200,
  3600,
  3100,
  3200,
  3100,
  3950,
  8350,

  3150,
  3700,
  2150,
  7300

];

let monthlyCaustic = [

  1250,
  1250,
  1500,
  2000,
  1500,
  2000,
  1500,
  1000,
  1250,
  1750,
  3000,
  6500,

  750,
  1500,
  250,
  1775

];

// =====================================================
// INPUT PEMAKAIAN
// =====================================================

function submitUsage(){

  const alum =
    parseFloat(document.getElementById("alumUsage").value)||0;

  const soda =
    parseFloat(document.getElementById("sodaUsage").value)||0;

  const caustic =
    parseFloat(document.getElementById("causticUsage").value)||0;

  const operator =
    document.getElementById("operatorWTP").value || "-";

  const waktu =
    document.getElementById("tanggalWTP").value ||
    new Date().toLocaleString();

  // =====================================================
  // KURANGI STOCK
  // =====================================================

  alumStock -= alum;
  sodaStock -= soda;
  causticStock -= caustic;

  updateStockTable();

  // =====================================================
  // INPUT KE TABLE
  // =====================================================

  let table =
    document.getElementById("usageTable");

  let row =
    table.insertRow(-1);

  row.insertCell(0).innerHTML = waktu;
  row.insertCell(1).innerHTML = operator;
  row.insertCell(2).innerHTML = alum;
  row.insertCell(3).innerHTML = soda;
  row.insertCell(4).innerHTML = caustic;

  // =====================================================
  // UPDATE DATA CHART HARIAN
  // =====================================================

  labels.push(waktu);

  alumData.push(alum);
  sodaData.push(soda);
  causticData.push(caustic);

  dailyChart.update();

  // =====================================================
  // UPDATE DATA BULANAN
  // =====================================================

  updateMonthlyRealtime(alum,soda,caustic);

  // =====================================================
  // UPDATE STATUS & LOGISTIK
  // =====================================================

  updateStatus();

  calculateLogistic();

}

// =====================================================
// UPDATE OUTSTANDING
// =====================================================

function updateOutstanding(){

  alumOutstanding =
    parseFloat(document.getElementById("alumOutstanding").value)||0;

  sodaOutstanding =
    parseFloat(document.getElementById("sodaOutstanding").value)||0;

  causticOutstanding =
    parseFloat(document.getElementById("causticOutstanding").value)||0;

  updateStockTable();

  calculateLogistic();

}

// =====================================================
// UPDATE TABLE STOCK
// =====================================================

function updateStockTable(){

  document.getElementById("alumStock")
  .innerHTML = alumStock.toLocaleString();

  document.getElementById("sodaStock")
  .innerHTML = sodaStock.toLocaleString();

  document.getElementById("causticStock")
  .innerHTML = causticStock.toLocaleString();

  document.getElementById("alumOutstandingView")
  .innerHTML = alumOutstanding.toLocaleString();

  document.getElementById("sodaOutstandingView")
  .innerHTML = sodaOutstanding.toLocaleString();

  document.getElementById("causticOutstandingView")
  .innerHTML = causticOutstanding.toLocaleString();

  document.getElementById("alumProjected")
  .innerHTML =
  (alumStock + alumOutstanding).toLocaleString();

  document.getElementById("sodaProjected")
  .innerHTML =
  (sodaStock + sodaOutstanding).toLocaleString();

  document.getElementById("causticProjected")
  .innerHTML =
  (causticStock + causticOutstanding).toLocaleString();

}

// =====================================================
// ANALISIS AIR WTP IMPROVED
// =====================================================

function analyzeWater(){

  const operator =
    document.getElementById("labOperator").value || "-";

  const waktu =
    document.getElementById("labDateTime").value || "-";

  // =====================================================
  // INPUT DATA
  // =====================================================

  const rwaterPh =
    parseFloat(document.getElementById("rwaterPh").value)||0;

  const rwaterTurbidity =
    parseFloat(document.getElementById("rwaterTurbidity").value)||0;

  const basinPh =
    parseFloat(document.getElementById("basinPh").value)||0;

  const basinTurbidity =
    parseFloat(document.getElementById("basinTurbidity").value)||0;

  const clarifierTurbidity =
    parseFloat(document.getElementById("clarifierTurbidity").value)||0;

  const sandTurbidity =
    parseFloat(document.getElementById("sandTurbidity").value)||0;

  const kationPh =
    parseFloat(document.getElementById("kationPh").value)||0;

  const kationSilica =
    parseFloat(document.getElementById("kationSilica").value)||0;

  const anionPh =
    parseFloat(document.getElementById("anionPh").value)||0;

  const anionSilica =
    parseFloat(document.getElementById("anionSilica").value)||0;

  const anionEc =
    parseFloat(document.getElementById("anionEc").value)||0;

  const boiler1Ph =
  parseFloat(document.getElementById("boiler1Ph").value)||0;

const boiler1Ec =
  parseFloat(document.getElementById("boiler1Ec").value)||0;

const boiler1Tds =
  parseFloat(document.getElementById("boiler1Tds").value)||0;

const boiler1Silica =
  parseFloat(document.getElementById("boiler1Silica").value)||0;

const boiler2Ph =
  parseFloat(document.getElementById("boiler2Ph").value)||0;

const boiler2Ec =
  parseFloat(document.getElementById("boiler2Ec").value)||0;

const boiler2Tds =
  parseFloat(document.getElementById("boiler2Tds").value)||0;

const boiler2Silica =
  parseFloat(document.getElementById("boiler2Silica").value)||0;

  // =====================================================
  // HASIL ANALISIS
  // =====================================================

  let result = `

  <h3>HASIL ANALISIS AIR WTP</h3>

  <b>Operator :</b> ${operator}<br>
  <b>Waktu :</b> ${waktu}<br><br>

  `;

  let normalCount = 0;
  let warningCount = 0;
  let criticalCount = 0;

  // =====================================================
  // R WATER
  // =====================================================

  result += `<b>R WATER</b><br>`;

  if(rwaterTurbidity > 300){

    result += `
    🔴 Turbidity sangat tinggi (${rwaterTurbidity})
    → tingkatkan dosing ALUM segera.<br>
    `;

    criticalCount++;

  }

  else if(rwaterTurbidity > 100){

    result += `
    🟠 Turbidity tinggi (${rwaterTurbidity})
    → optimalkan dosing ALUM.<br>
    `;

    warningCount++;

  }

  else{

    result += `
    🟢 Turbidity normal.<br>
    `;

    normalCount++;

  }

  if(rwaterPh < 6.5){

    result += `
    🟠 pH rendah (${rwaterPh})
    → tambahkan CAUSTIC SODA / SODA ASH.<br>
    `;

    warningCount++;

  }

  else if(rwaterPh > 8.5){

    result += `
    🟠 pH terlalu tinggi (${rwaterPh})
    → kurangi chemical alkali.<br>
    `;

    warningCount++;

  }

  else{

    result += `
    🟢 pH R Water normal.<br>
    `;

    normalCount++;

  }

  result += `<br>`;

  // =====================================================
  // WATER BASIN
  // =====================================================

  result += `<b>WATER BASIN</b><br>`;

  if(basinTurbidity > 80){

    result += `
    🟠 Turbidity basin tinggi
    → cek stabilitas koagulasi.<br>
    `;

    warningCount++;

  }

  else{

    result += `
    🟢 Kondisi basin normal.<br>
    `;

    normalCount++;

  }

  if(basinPh < 6 || basinPh > 8.5){

    result += `
    🟠 pH basin abnormal (${basinPh}).<br>
    `;

    warningCount++;

  }

  result += `<br>`;

  // =====================================================
  // CLARIFIER
  // =====================================================

  result += `<b>CLARIFIER</b><br>`;

  if(clarifierTurbidity > 50){

    result += `
    🔴 Turbidity clarifier tinggi
    → indikasi flokulasi gagal / dosing tidak optimal.<br>
    `;

    criticalCount++;

  }

  else{

    result += `
    🟢 Clarifier bekerja normal.<br>
    `;

    normalCount++;

  }

  result += `<br>`;

  // =====================================================
  // SANDFILTER
  // =====================================================

  result += `<b>SANDFILTER</b><br>`;

  if(sandTurbidity > 20){

    result += `
    🟠 Turbidity sandfilter tinggi
    → lakukan backwash filter.<br>
    `;

    warningCount++;

  }

  else{

    result += `
    🟢 Sandfilter normal.<br>
    `;

    normalCount++;

  }

  result += `<br>`;

  // =====================================================
  // KATION
  // =====================================================

  result += `<b>KATION</b><br>`;

  if(kationPh > 5){

    result += `
    🔴 pH kation terlalu tinggi (${kationPh})
    → regenerasi resin kation.<br>
    `;

    criticalCount++;

  }

  else{

    result += `
    🟢 pH kation normal.<br>
    `;

    normalCount++;

  }

  if(kationSilica > 0.1){

    result += `
    🟠 Silica kation tinggi
    → resin mulai jenuh.<br>
    `;

    warningCount++;

  }

  result += `<br>`;

  // =====================================================
  // ANION
  // =====================================================

  result += `<b>ANION</b><br>`;

  if(anionPh < 7 || anionPh > 9){

    result += `
    🔴 pH anion abnormal (${anionPh})
    → cek regenerasi resin anion.<br>
    `;

    criticalCount++;

  }

  else{

    result += `
    🟢 pH anion normal.<br>
    `;

    normalCount++;

  }

  if(anionSilica > 0.02){

    result += `
    🔴 Silica anion tinggi
    → kualitas DM water menurun.<br>
    `;

    criticalCount++;

  }

  if(anionEc > 20){

    result += `
    🟠 EC anion tinggi (${anionEc})
    → indikasi kebocoran ion.<br>
    `;

    warningCount++;

  }

  else{

    result += `
    🟢 Conductivity anion normal.<br>
    `;

    normalCount++;

  }

  result += `<br>`;

  // =====================================================
  // HEALTH SCORE
  // =====================================================

  const totalPoint =
    normalCount + warningCount + criticalCount;

  const score =
    Math.max(
      0,
      Math.min(
        100,
        ((normalCount*10)+(warningCount*5)) /
        (totalPoint*10) * 100
      )
    );

  let status = "";

  if(score >= 85){

    status = "GOOD";

  }

  else if(score >= 60){

    status = "WARNING";

  }

  else{

    status = "CRITICAL";

  }

  result += `

  <hr>

  <h3>WTP HEALTH SCORE</h3>

  <b>Score :</b> ${score.toFixed(0)}%<br>

  <b>Status :</b> ${status}<br>

  <b>Normal :</b> ${normalCount}<br>

  <b>Warning :</b> ${warningCount}<br>

  <b>Critical :</b> ${criticalCount}<br>

  `;

  result += `<br><b>ANALISIS BOILER</b><br><br>`;

// =====================================================
// BOILER 1
// =====================================================

result += `<b>Boiler 1</b><br>`;

if(boiler1Ph < 10){

  result +=
  "• pH terlalu rendah → tambahkan chemical alkalinity.<br>";

}

else if(boiler1Ph > 11){

  result +=
  "• pH terlalu tinggi → kontrol dosing chemical boiler.<br>";

}

else{

  result +=
  "• pH boiler normal.<br>";

}

if(boiler1Ec > 1000){

  result +=
  "• EC tinggi → indikasi konsentrasi padatan tinggi, lakukan blowdown.<br>";

}

if(boiler1Tds > 500){

  result +=
  "• TDS tinggi → lakukan blowdown boiler.<br>";

}

if(boiler1Silica > 20){

  result +=
  "• Silica tinggi → potensi scaling pada boiler tube.<br>";

}

// =====================================================
// BOILER 2
// =====================================================

result += `<br><b>Boiler 2</b><br>`;

if(boiler2Ph < 10){

  result +=
  "• pH terlalu rendah → tambahkan chemical alkalinity.<br>";

}

else if(boiler2Ph > 11){

  result +=
  "• pH terlalu tinggi → kontrol dosing chemical boiler.<br>";

}

else{

  result +=
  "• pH boiler normal.<br>";

}

if(boiler2Ec > 1000){

  result +=
  "• EC tinggi → indikasi konsentrasi padatan tinggi, lakukan blowdown.<br>";

}

if(boiler2Tds > 500){

  result +=
  "• TDS tinggi → lakukan blowdown boiler.<br>";

}

if(boiler2Silica > 20){

  result +=
  "• Silica tinggi → potensi scaling pada boiler tube.<br>";

}

  // =====================================================
  // TAMPILKAN HASIL
  // =====================================================

  document.getElementById("waterRecommendation")
  .innerHTML = result;

}

// =====================================================
// STATUS STOCK
// =====================================================

function updateStatus(){

  setStatus(
    alumStock,
    chemicalData.alum,
    "alumStatus"
  );

  setStatus(
    sodaStock,
    chemicalData.soda,
    "sodaStatus"
  );

  setStatus(
    causticStock,
    chemicalData.caustic,
    "causticStatus"
  );

}

function setStatus(stock,data,id){

  let status = "";
  let className = "";

  if(stock <= data.criticalStock){

    status = "CRITICAL";
    className = "status-critical";

  }

  else if(stock <= data.safetyStock){

    status = "WARNING";
    className = "status-warning";

  }

  else{

    status = "AMAN";
    className = "status-aman";

  }

  document.getElementById(id).innerHTML = `
  <span class="${className}">
  ${status}
  </span>
  `;

}

// =====================================================
// ANALISIS LOGISTIK
// =====================================================

function calculateLogistic(){

  // =====================================================
  // TOTAL PEMAKAIAN BULANAN
  // =====================================================

  const totalMonthlyAlum =
    monthlyAlum.reduce((a,b)=>a+b,0);

  const totalMonthlySoda =
    monthlySoda.reduce((a,b)=>a+b,0);

  const totalMonthlyCaustic =
    monthlyCaustic.reduce((a,b)=>a+b,0);

  // =====================================================
  // RATA-RATA PEMAKAIAN BULANAN
  // =====================================================

  const jumlahBulan =
    monthlyLabels.length;

  const avgMonthlyAlum =
    totalMonthlyAlum / jumlahBulan;

  const avgMonthlySoda =
    totalMonthlySoda / jumlahBulan;

  const avgMonthlyCaustic =
    totalMonthlyCaustic / jumlahBulan;

  // =====================================================
  // AVERAGE DAILY USAGE
  // =====================================================

  const aduAlum =
    avgMonthlyAlum / 30;

  const aduSoda =
    avgMonthlySoda / 30;

  const aduCaustic =
    avgMonthlyCaustic / 30;

  document.getElementById("aduResult").innerHTML = `

  Alum : ${aduAlum.toFixed(1)} kg/hari<br>
  Soda : ${aduSoda.toFixed(1)} kg/hari<br>
  Caustic Soda: ${aduCaustic.toFixed(1)} kg/hari

  `;

  // =====================================================
  // PREDIKSI STOCK HABIS
  // =====================================================

  const prediksiAlum =
    alumStock / (aduAlum || 1);

  const prediksiSoda =
    sodaStock / (aduSoda || 1);

  const prediksiCaustic =
    causticStock / (aduCaustic || 1);

  document.getElementById("predictResult").innerHTML = `

  Alum : ${prediksiAlum.toFixed(0)} hari<br>
  Soda : ${prediksiSoda.toFixed(0)} hari<br>
  Caustic Soda: ${prediksiCaustic.toFixed(0)} hari

  `;

  // =====================================================
  // FORECAST BULAN DEPAN
  // =====================================================

  document.getElementById("forecastResult").innerHTML = `

  Alum : ${avgMonthlyAlum.toFixed(0)} kg/bulan<br>
  Soda : ${avgMonthlySoda.toFixed(0)} kg/bulan<br>
  Caustic Soda: ${avgMonthlyCaustic.toFixed(0)} kg/bulan

  `;

  // =====================================================
  // SAFETY STOCK
  // =====================================================

  const safetyAlum =
    avgMonthlyAlum * 4;

  const safetySoda =
    avgMonthlySoda * 4;

  const safetyCaustic =
    avgMonthlyCaustic * 4;

  // =====================================================
  // PROJECTED STOCK
  // =====================================================

  const projectedAlum =
    alumStock + alumOutstanding;

  const projectedSoda =
    sodaStock + sodaOutstanding;

  const projectedCaustic =
    causticStock + causticOutstanding;

  // =====================================================
  // REKOMENDASI ORDER
  // =====================================================

  const orderAlum =
    Math.max(
      0,
      safetyAlum - projectedAlum
    );

  const orderSoda =
    Math.max(
      0,
      safetySoda - projectedSoda
    );

  const orderCaustic =
    Math.max(
      0,
      safetyCaustic - projectedCaustic
    );

  document.getElementById("orderResult").innerHTML = `

  Alum :
  ${orderAlum.toFixed(0)} kg<br>

  Soda :
  ${orderSoda.toFixed(0)} kg<br>

  Caustic Soda :
  ${orderCaustic.toFixed(0)} kg

  `;

}

// =====================================================
// DOWNLOAD EXCEL
// =====================================================

function downloadExcel(){

  let table =
    document.getElementById("usageTable");

  let workbook =
    XLSX.utils.table_to_book(table,{
      sheet:"Log Pemakaian"
    });

  XLSX.writeFile(
    workbook,
    "LOG_PEMAKAIAN_CHEMICAL.xlsx"
  );

}

// =====================================================
// DAILY LINE CHART
// =====================================================

const dailyChart = new Chart(
document.getElementById("dailyChart"),{

  type:"line",

  data:{

    labels:labels,

    datasets:[

      {

        label:"ALUM",

        data:alumData,

        borderColor:"#003566",

        borderWidth:3

      },

      {

        label:"SODA ASH",

        data:sodaData,

        borderColor:"#0077b6",

        borderWidth:3

      },

      {

        label:"CAUSTIC SODA",

        data:causticData,

        borderColor:"#00b4d8",

        borderWidth:3

      }

    ]

  },

  options:{
    responsive:true
  }

});

// =====================================================
// UPDATE MONTHLY REALTIME
// =====================================================

function updateMonthlyRealtime(
  alum,
  soda,
  caustic
){

  const now = new Date();

  const bulan =
    now.toLocaleString("id-ID",{
      month:"short"
    });

  const tahun =
    now.getFullYear();

  const label =
    `${bulan} ${tahun}`;

  let index =
    monthlyLabels.indexOf(label);

  if(index === -1){

    monthlyLabels.push(label);

    monthlyAlum.push(alum);
    monthlySoda.push(soda);
    monthlyCaustic.push(caustic);

  }

  else{

    monthlyAlum[index] += alum;
    monthlySoda[index] += soda;
    monthlyCaustic[index] += caustic;

  }

  monthlyChart.update();

}

// =====================================================
// MONTHLY BAR CHART
// =====================================================

const monthlyChart = new Chart(
document.getElementById("monthlyChart"),{

  type:"bar",

  data:{

    labels:monthlyLabels,

    datasets:[

      {

        label:"ALUM",

        data:monthlyAlum,

        backgroundColor:"#003566"

      },

      {

        label:"SODA ASH",

        data:monthlySoda,

        backgroundColor:"#0077b6"

      },

      {

        label:"CAUSTIC SODA",

        data:monthlyCaustic,

        backgroundColor:"#00b4d8"

      }

    ]

  },

  options:{

    responsive:true,

    plugins:{

      legend:{
        position:"top"
      }

    },

    scales:{

      y:{
        beginAtZero:true
      }

    }

  }

});

// =====================================================
// AUTO LOAD
// =====================================================

updateStockTable();
updateStatus();
calculateLogistic();