import React, {useContext, memo} from 'react';

import { Card, Table } from "react-bootstrap";
import { MathJax } from "better-react-mathjax";
import Plot from "react-plotly.js";

export const GeoneutrinoRates = memo(() => {
  const data= [
    {
      name: `No Mantle`,
      type: "scatter",
      mode: "lines",
      x: [0., 80.],
      y: [0., 80.],
      line: {
        color: "brown",
        width: 1,
        dash: "solid"
      },
    },
    {
      name: `Best Fit`,
      type: "scatter",
      mode: "lines",
      x: [0., 60.],
      y: [14.7629, 74.7629],
      line: {
        color: "grey",
        width: 2,
        dash: "dash"
      },
    },
    {
      name: `Best Fit +/-1𝜎`,
      type: "scatter",
      showlegend: true,
      mode: "lines",
      x: [0., 60.],
      y: [19.58173, 79.58173],
      line: {
        color: "grey",
        width: 2,
        dash: "dot"
      },
    },
    {
      name: `Best Fit -1𝜎`,
      type: "scatter",
      showlegend: false,
      mode: "lines",
      x: [0., 60.],
      y: [9.94407, 69.94407],
      line: {
        color: "grey",
        width: 2,
        dash: "dot"
      },
    },
    {
      name: `JUNO`,
      type: "scatter",
      mode: "markers",
      x: [40.4],
      y: [73],
      marker: {
        symbol: ["circle"],
        color: "black",
        size: 6
      },
      error_y: {
        type: "data",
        array: [11.0],
        visible: true,
        color: "black"
      },
      error_x: {
        type: "data",
        array: [5.6],
        arrayminus: [5.0],
        visible: true,
        color: "black"
     },
    },
    {
      name: `SNO+`,
      type: "scatter",
      mode: "markers",
      x: [34.2],
      y: [48],
      marker: {
        symbol: ["circle"],
        color: "red",
        size: 6
      },
      error_y: {
        type: "data",
        symmetric: false,
        array: [14.0],
        arrayminus: [12.0],
        visible: true,
        color: "red"
      },
      error_x: {
        type: "data",
        array: [9.2],
        arrayminus: [5.3],
        visible: true,
        color: "red"
     },
    },
    {
      name: `Borexino`,
      type: "scatter",
      mode: "markers",
      x: [25.9],
      y: [47.0],
      marker: {
        symbol: ["circle"],
        color: "green",
        size: 6
      },
      error_y: {
        type: "data",
        symmetric: false,
        array: [8.6],
        arrayminus: [8.1],
        visible: true,
        color: "green"
      },
      error_x: {
        type: "data",
        array: [4.9],
        arrayminus: [4.1],
        visible: true,
        color: "green"
     },
    },
    {
      name: `KamLAND`,
      type: "scatter",
      mode: "markers",
      x: [25.1],
      y: [30.7],
      marker: {
        symbol: ["circle"],
        color: "blue",
        size: 6
      },
      error_y: {
        type: "data",
        symmetric: false,
        array: [4.5],
        arrayminus: [4.5],
        visible: true,
        color: "blue"
      },
      error_x: {
        type: "data",
        array: [5.3],
        arrayminus: [5.3],
        visible: true,
        color: "blue"
     },
    },
  ];

  var layout = {
    title: { text: `Geo-neutrino Observations as of 2026` },
    yaxis: {
      title: { text: `Total Rate (TNU)` },
      rangemode: "tozero",
    },
    xaxis: {
      title: { text: `Lithosphere Rate (TNU)` },
      rangemode: "tozero",
    },
    autosize: true,
    legend: {
      x: 1,
      xanchor: "right",
      y: 1,
    },
    annotations: [
      {
        showarrow: false,
        text: "geoneutrinos.org",
        x: 1.1,
        xref: "paper",
        y: -0.15,
        yref: "paper",
      },
    ],
  };
  var config = {
    toImageButtonOptions: {
      filename: 'Geonu-rates'
    }
  };
  return (
    <Card>
      <Card.Header>Geo-neutrino Rates 2026</Card.Header>
      <Card.Body>
        <p>
          The reported geo-neutrino observations as of 2026 are plotted as total rate versus lithosphere rate and fitted with a line of unity slope using Minuit2/Migrad (𝜒<sup>2</sup>/n<sub>dof</sub> = 4.34/3 and p = 0.2268).
          These four underground observatories resolve a geo-neutrino rate of 14.8 +/- 4.8 NIU from the homogeneous mantle, establishing a signal significance of 3.1 𝜎.
          The radiogenic heating in the homogeneous mantle that corresponds to the rate from this fit depends on the ratios of the mass fraction abundances for Th/U and K/U.
          Assuming K/U = 13,000 and Th/U = 3.9 (2.75) gives 18.6 +/- 6.1 (17.4 +/- 5.7) TW. Assuming K/U = 10,000 and Th/U = 3.9 (2.75) gives 17.8 +/- 5.8 (16.5 +/- 5.4) TW.
       </p>
        <Plot
          useResizeHandler={true}
          style={{ width: "100%" }}
          data={data}
          layout={layout}
          config={config}
        />
        <div>
          <Table>
            <thead>
              <tr>
                <th>(TW/TNU)</th>
                <th>DMM</th>
                <th>OCR</th>
                <th>Chon</th>
                <th>BCC</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Th/U</td>
                <td>2.75</td>
                <td>3.00</td>
                <td>3.90</td>
                <td>4.31</td>
              </tr>
              <tr>
                <td>K/U=13,000</td>
                <td>1.176</td>
                <td>1.195</td>
                <td>1.258</td>
                <td>1.285</td>
              </tr>
              <tr>
                <td>K/U=10,000</td>
                <td>1.120</td>
                <td>1.140</td>
                <td>1.206</td>
                <td>1.234</td>
              </tr>
            </tbody>
          </Table>
        </div>
      </Card.Body>
    </Card>
  );
});

export const GeoneutrinoResults = memo(() => {
  const data= [
    {
      name: `JUNO`,
      type: "scatter",
      mode: "markers",
      x: [6.8],
      y: [73],
      marker: {
        symbol: ["circle"],
        color: "black",
        size: 6
      },
      error_y: {
        type: "data",
        array: [11.0],
        visible: true,
        color: "black"
      },
      error_x: {
        type: "data",
        array: [0.1],
        visible: true,
        color: "black"
     },
    },
    {
      name: `SNO+`,
      type: "scatter",
      mode: "markers",
      x: [0.877],
      y: [48],
      marker: {
        symbol: ["circle"],
        color: "red",
        size: 6
      },
      error_y: {
        type: "data",
        symmetric: false,
        array: [14.0],
        arrayminus: [12.0],
        visible: true,
        color: "red"
      },
      error_x: {
        type: "data",
        array: [0.1],
        visible: true,
        color: "red"
     },
    },
    {
      name: `Borexino`,
      type: "scatter",
      mode: "markers",
      x: [1.29],
      y: [47.0],
      marker: {
        symbol: ["circle"],
        color: "green",
        size: 6
      },
      error_y: {
        type: "data",
        symmetric: false,
        array: [8.6],
        arrayminus: [8.1],
        visible: true,
        color: "green"
      },
      error_x: {
        type: "data",
        array: [0.05],
        visible: true,
        color: "green"
     },
    },
    {
      name: `KamLAND`,
      type: "scatter",
      mode: "markers",
      x: [6.39],
      y: [30.7],
      marker: {
        symbol: ["circle"],
        color: "blue",
        size: 6
      },
      error_y: {
        type: "data",
        symmetric: false,
        array: [4.5],
        arrayminus: [4.5],
        visible: true,
        color: "blue"
      },
      error_x: {
        type: "data",
        array: [0.14],
        visible: true,
        color: "blue"
     },
    },
  ];

  var layout = {
    title: { text: `Geo-neutrino Results 2026` },
    yaxis: {
      title: { text: `Rate (TNU)` },
      rangemode: "tozero",
    },
    xaxis: {
      title: { text: `Exposure (1/TNU)` },
      autorange: true,
    },
    autosize: true,
    legend: {
      x: 0.6,
      xanchor: "right",
      y: 1,
    },
    annotations: [
      {
        showarrow: false,
        text: "geoneutrinos.org",
        x: 1.1,
        xref: "paper",
        y: -0.15,
        yref: "paper",
      },
    ],
  };
  var config = {
    toImageButtonOptions: {
      filename: 'Geonu-results'
    }
  };
  return (
    <Card>
      <Card.Header>Geo-neutrino Results 2026</Card.Header>
      <Card.Body>
        <p>
          Plot shows the results of geo-neutrino observations as of 2026. Black marks the measurement by <a href="https://sites.uci.edu/neutrino2026/">JUNO</a> at Jiangmen, China. Red marks the measurement by <a href="https://arxiv.org/pdf/2511.11856">SNO+</a> at SNOLAB.
          (The plotted exposures for JUNO and SNO+ are estimated from the reported livetimes, 207.2 and 685 days, respectively, assuming 20 kT and 780 tonnes of LS with 6x10<sup>28</sup> free-protons per tonne, repsectively,
          and assigning an arbitrary uncertainty of 0.1 TNU<sup>-1</sup>).
          Green marks the measurement by <a href="https://doi.org/10.1103/PhysRevD.101.012009">Borexino</a> at Gran Sasso (LNGS),
          and blue marks the measurement by <a href="https://doi.org/10.1029/2022GL099566">KamLAND</a> at Kamioka.
       </p>
        <Plot
          useResizeHandler={true}
          style={{ width: "100%" }}
          data={data}
          layout={layout}
          config={config}
        />
        <div>
          <Table>
            <thead>
              <tr>
                <th>Rate (TNU) </th>
                <th>Borexino</th>
                <th>JUNO</th>
                <th>KamLAND</th>
                <th>SNO+</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Observed</td>
                <td>47<sup>[1]</sup></td>
                <td>73<sup>[2]</sup></td>
                <td>30.7<sup>[3]</sup></td>
                <td>48<sup>[4]</sup></td>
              </tr>
              <tr>
                <td>Observed Range</td>
                <td>38.9 - 55.6</td>
                <td>62 - 84</td>
                <td>26.2 - 35.2</td>
                <td>36 - 62</td>
              </tr>
              <tr>
                <td>Lithosphere</td>
                <td>25.9<sup>[1]</sup></td>
                <td>40.4<sup>[5]</sup></td>
                <td>25.1<sup>[3]</sup></td>
                <td>34.2<sup>[6]</sup></td>
              </tr>
              <tr>
                <td>Lithosphere Range</td>
                <td>21.8 - 30.8</td>
                <td>35.4 - 46.0</td>
                <td>19.8 - 30.4</td>
                <td>28.9 - 43.4</td>
              </tr>
            </tbody>
          </Table>
        </div>
        <div>
          <small>
            [1] M. Agostini et al. (2020), <i>Comprehensive geoneutrino analysis with Borexino</i>, Phys. Rev. D 101, 012009. <br />
            [2] Y. Wang et al. (2026), <i>JUNO Experiment</i>, slides at Neutrino 2026, Irvine. <br />
            [3] S. Abe et al. (2022), <i>Abundances of Uranium and Thorium Elements in Earth Estimated by Geoneutrino Spectroscopy</i>, Geophys. Res. Lett. 49, e2022GL099566. <br />
            [4] M. Abreu (2025), <i>Measurement of reactor antineutrino oscillations with 1.46 ktonne-years of data at SNO+</i>, arXiv:2511.11856v4. <br />
            [5] R. Gao et al. (2019), <i>JULOC: A local 3-D high-resolution crustal model in South China for forecasting geoneutrino measurements at JUNO</i>, PEPI 299, 106409. <br />
            [6] V. Strati et al. (2017), <i>Perceiving the Crust in 3-D: A Model Integrating Geological, Geochemical, and Geophysical Data</i>, Geochem., Geophys., Geosyst. 18, 4326-4341. <br />
          </small>
        </div>
      </Card.Body>
    </Card>
  );
});
