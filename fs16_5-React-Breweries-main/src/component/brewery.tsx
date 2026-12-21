import { useParams } from "react-router-dom";
import { useFetchBrewery } from "../hooks/hooks";
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import * as React from 'react';

const BreweryComponent = ()=>{
    const {id}  = useParams();
    let searchId: string = id||"";
    const { brewery} = useFetchBrewery(searchId);
   
    return (
        <React.Fragment>
          {brewery ? (
            <CardContent>
              <Typography sx={{ fontSize: 14 }} color="text.secondary" gutterBottom>
                ID: {brewery.id}
              </Typography>
              <Typography variant="h5" component="div">
                City: {brewery.city}
              </Typography>
              <Typography variant="h5" component="div">
                Type: {brewery.brewery_type}
              </Typography>
              <Typography variant="h5" component="div">
                Address: {brewery.address_1}
              </Typography>
              <Typography variant="h5" component="div">
                State: {brewery.state}
              </Typography>
              <Typography variant="h5" component="div">
                URL: {brewery.website_url}
              </Typography>
            </CardContent>
          ) : (
            <p>The brewery is empty.</p>
          )}
        </React.Fragment>
      );
      
}

export default BreweryComponent