import logo from "./logo.svg";
import "./App.css";
import Test from "./Test";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import CloudIcon from "@mui/icons-material/Cloud";
import Button from "@mui/material/Button";
import axios from "axios";
import moment from "moment";
import { useEffect } from "react";
import { useState } from "react";

const theme = createTheme({
  typography: {
    fontFamily: ["IBM"],
  },
});
function App() {
  const DateTime = moment().format("llll");
  const [temp, setTemp] = useState({
    number: null,
    description: "",
    min: null,
    max: null,
    icon: null,
  });

  useEffect(() => {
    axios
      .get(
        "https://api.openweathermap.org/data/2.5/weather?lat=33.51&lon=36.31&appid=c4315f7547d964c3b7126b6534e470dc"
      )
      .then(function (response) {
        // handle success
        const responseTemp = Math.round(response.data.main.temp - 272.15);

        const min = Math.round(response.data.main.temp_min - 272.15);
        const max = Math.round(response.data.main.temp_max - 272.15);
        const description = response.data.weather[0].description;
        const responseIcon = response.data.weather[0].icon;

        setTemp({
          number: responseTemp,
          min: min,
          max: max,
          description: description,
          icon: `https://openweathermap.org/img/wn/${responseIcon}@2x.png `,
        });
        console.log(min, max, description);
      })
      .catch(function (error) {
        // handle error
        console.log(error);
      });
  }, []);

  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <Container maxWidth="sm" style={{}}>
          {/*CONTENT CONTAINER */}
          <div
            style={{
              height: "100vh",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexDirection: "column",
            }}
          >
            {/*CARD*/}
            <div
              dir="rtl"
              style={{
                width: "100%",
                background: "rgb(28 52 91 / 36% )",
                color: "white",
                padding: "10px",
                borderRadius: "15px",
                boxShadow: "0px 11px 1px rgb(0,0,0,0.05)",
              }}
            >
              {/*CONTENT*/}
              <div>
                {/*CITY & TIME*/}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "start",
                    alignItems: "end",
                    marginRight: "20px",
                  }}
                  dir="rtl"
                >
                  <Typography
                    variant="h2"
                    style={{ fontWeight: "600", marginRight: "20px" }}
                  >
                    سوريا
                  </Typography>

                  <Typography variant="h4" style={{ marginRight: "20px" }}>
                    {DateTime}
                  </Typography>
                </div>
                {/*====CITY & TIME====*/}

                <hr />
                <div
                  style={{ display: "flex", justifyContent: "space-around" }}
                >
                  {/*DEGREE & DESCRIPTION*/}
                  <div>
                    {/* TEMP*/}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Typography variant="h2" style={{ textAlign: "right" }}>
                        {temp.number}
                      </Typography>
                      <img src={temp.icon} alt="weather_icon" />
                    </div>
                    {/*====TEMP====*/}
                    <Typography variant="h5">{temp.description}</Typography>
                    {/*MIN & MAX */}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <h5>الصغرى {temp.min}</h5>
                      <h5> | </h5>

                      <h5>الكبرى {temp.max}</h5>
                    </div>
                  </div>
                  {/*====DEGREE & DESCRIPTION====*/}
                  <CloudIcon
                    style={{
                      fontsize: "200px",
                      width: "200px",
                      height: "200px",
                      color: "white",
                    }}
                  />
                </div>
              </div>
              {/*====CONTENT====*/}
            </div>
            {/*====CARD====*/}
            {/*BUTTON*/}
            <div
              dir="rtl"
              style={{
                display: "flex",
                justifyContent: "end",
                width: "100%",
                marginTop: "20px",
              }}
            >
              <Button style={{ color: "white" }} variant="text">
                English
              </Button>
            </div>
            {/*====BUTTON====*/}
          </div>
          {/*====CONTENT CONTAINER====*/}
        </Container>{" "}
      </ThemeProvider>
    </div>
  );
}

export default App;
