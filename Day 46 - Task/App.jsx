// import Navbar from "./Navbar";
// import Card from "./Card";
// import ButtonGroup from "./ButtonGroup";

// import MuiTypography from "./MuiTypography";
// import MuiBox from "./MuiBox";
// import MuiCard from "./MuiCard";
// import MuiLoginForm from "./MuiLoginForm";
// import MuiCheckBox from "./MuiCheckBox";

// import Weather from "./Weather";
// import Calculator from "./Calculator";

// import Gender from "./Gender";
// import ThemeToggle from "./ThemeToggle";
// import MuiSwitchDemo from "./MuiSwitchDemo";
// import UseRefDemo from "./UseRefDemo";

// function App() {

//   return (
//     <>

      
//       {/* <Navbar /> */}

//       <div className="min-h-screen bg-gray-100 flex flex-col items-center gap-10 p-10">

        
//         {/* <Card /> */}

//         {/* <ButtonGroup /> */}

//         {/* <MuiTypography /> */}

//         {/* <MuiBox /> */}

//         {/* <MuiCard /> */}

//         {/* <MuiLoginForm /> */}

//         {/* <MuiCheckBox /> */}

//         {/* <Weather /> */}

//         {/* <Calculator /> */}

//         {/* <Gender /> */}

//         {/* <ThemeToggle /> */}

//         {/* <MuiSwitchDemo /> */}

//         <UseRefDemo />

//       </div>

//     </>
//   );
// }

// export default App;

// import { Routes, Route, Link } from "react-router-dom";

// import Home from "./pages/Home";
// import About from "./pages/About";
// import Users from "./pages/Users";
// import UserDetails from "./pages/UserDetails";

// function App() {
//   return (
//     <div>
//       <nav>
//         <Link to="/">Home</Link> |{" "}
//         <Link to="/about">About</Link> |{" "}
//         <Link to="/users">Users</Link>
//       </nav>

//       <hr />

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/users" element={<Users />} />
//         <Route path="/users/:id" element={<UserDetails />} />
//       </Routes>
//     </div>
//   );
// }

// export default App;

// import Card from "./Card";
// import ButtonGroup from "./ButtonGroup";

// function App() {
//   return (
//     <div className="p-8 space-y-8">
//       <h1 className="text-3xl font-bold">
//         React + Tailwind Demo
//       </h1>

//       <Card
//         title="React + Tailwind"
//         description="This card uses spacing, typography, border and shadow utilities."
//       />

//       <ButtonGroup />
//     </div>
//   );
// }

// export default App;

// import { Container, Stack } from "@mui/material";

// import LoginForm from "./LoginForm";
// import ProductCard from "./ProductCard";

// function App() {
//   return (
//     <Container sx={{ mt: 5 }}>
//       <Stack spacing={4}>
//         <LoginForm />
//         <ProductCard />
//       </Stack>
//     </Container>
//   );
// }

// export default App;

import { useState } from "react";
import {
  Box,
  Typography,
  Switch,
  Radio,
  RadioGroup,
  FormControl,
  FormControlLabel,
  FormLabel,
} from "@mui/material";

function App() {
  const [gender, setGender] = useState("Male");
  const [darkMode, setDarkMode] = useState(false);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: darkMode ? "#121212" : "#f5f5f5",
        color: darkMode ? "#ffffff" : "#000000",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 3,
      }}
    >
      <Typography variant="h4">
        {darkMode ? "Dark Mode" : "Light Mode"}
      </Typography>

      <Switch
        checked={darkMode}
        onChange={() => setDarkMode(!darkMode)}
      />

      <FormControl>
        <FormLabel
          sx={{
            color: darkMode ? "#ffffff" : "#000000",
          }}
        >
          Gender
        </FormLabel>

        <RadioGroup
          value={gender}
          onChange={(e) => setGender(e.target.value)}
        >
          <FormControlLabel
            value="Male"
            control={<Radio />}
            label="Male"
          />

          <FormControlLabel
            value="Female"
            control={<Radio />}
            label="Female"
          />
        </RadioGroup>
      </FormControl>

      <Typography variant="h6">
        Selected Gender: {gender}
      </Typography>
    </Box>
  );
}

export default App;