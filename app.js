class PopulationWidget {

  constructor(container) {
  this.container = container;
  this.chart = null;
  this.data = null; // data storage

  this.createUI();

}
// Interface creation logic
createUI() {
this.el = document.createElement("div");
this.el.className = "widget";

this.el.innerHTML = `
  <select class="country">
    <option>New Zealand</option>
    <option>United Kingdom</option>
    <option>China</option>
    <option>India</option>
    <option>Japan</option>
  </select>

  <select class="dataType">
    <option value="population">Population</option>
    <option value="median_age">Median Age</option>
    <option value="density">Density</option>
    <option value="migrants">Migrants</option>
  </select>

  <select class="chartType">
    <option value="bar">Bar</option>
    <option value="line">Line</option>
    <option value="radar">Radar</option>
  </select>

  <button class="loadBtn">Load Data</button>
  <button class="closeBtn">Close</button>
  
  <p class="status"></p>

  <canvas></canvas>
`;
// Append widget to container
this.container.appendChild(this.el);
this.status =this.el.querySelector(".status");

this.loadBtn = this.el.querySelector(".loadBtn");
this.closeBtn = this.el.querySelector(".closeBtn");

this.loadBtn.addEventListener("click", () => this.loadData());
this.closeBtn.addEventListener("click", () => this.el.remove());

}

// Data fetching logic
async loadData() {
const country = this.el.querySelector(".country").value;
const chartType = this.el.querySelector(".chartType").value;
const dataType = this.el.querySelector(".dataType").value;

const url = `https://api.api-ninjas.com/v1/population?country=${country}`;

this.status.textContent = "Loading";

try {
  const res = await fetch(url, {
  headers: {
    "X-Api-Key": "dNKxPtW6GUnZbB2TG3EiPczX0K4pzDq0C7vLKMxg"
  }
});
if (!res.ok) {
  throw new Error("Error fetching data");
}

const data = await res.json();

this.data = Array.isArray(data) ? data[0] : data; 

this.status.textContent = ""; // clear status

this.renderChart(this.data, chartType, dataType);

} catch (error){
  console.error("Fetch error:", error); 
  this.status.textContent = "Error"; }
}

// Chart rendering logic
renderChart(data, chartType, label) {
const canvas = this.el.querySelector("canvas");

if (this.chart) {
  this.chart.destroy();
}
// Extract years and values for the selected data type
const years = data.historical_population.map(p => p.year).reverse(); 
const values = data.historical_population.map(p => p.population).reverse();
// Create new chart instance
this.chart = new Chart(canvas, {
  type: chartType,
  data: {
    labels: years,
    datasets: [{
      label: label,
      data: values
    }]
  }
});

}
}

// dashboard logic
const dashboard = document.getElementById("dashboard");
// Add initial widget
document.getElementById("addWidgetBtn").addEventListener("click", () => {
new PopulationWidget(dashboard);
});
