import Box from '@mui/material/Box';
import BreweryListComponent from './component/brewerylist';
import {
    BrowserRouter as Router,
    Route,
    Routes,
  } from "react-router-dom";
import BreweryComponent from './component/brewery';

const MainBox = () => {
    return(
        <Box
      sx={{
        width: '100%',
        height: '100%',
      }}>
        <Router>
        <Routes>
        <Route path="/" element={<BreweryListComponent />} />
        <Route path="/brewery/:id" element={<BreweryComponent />} />
        </Routes>
        </Router>
    </Box>
    );

}

export default MainBox;
