import { useFetchBreweries } from "../hooks/hooks"
import { useState, useEffect} from "react";
import { Brewery } from "../interfaces/Brewery";

import axios, {AxiosError} from "axios"
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import Link from '@mui/material/Link';
import InputBase from '@mui/material/InputBase';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import { Box } from "@mui/material";

interface Column {
  id: 'id' | 'name' | 'brewery_type' |'address_1' | 'city' | 'state' | 'website_url';
  label: string;
  minWidth?: number;
  align?: 'right';
  format?: (value: number) => string;
}

const columns: readonly Column[] = [
  { id: 'id', label: 'ID', minWidth: 170 },
  { id: 'name', label: '\u00a0Name', minWidth: 100 },
  {
    id: 'address_1',
    label: 'Address',
    minWidth: 170,
    align: 'right',
    format: (value: number) => value.toLocaleString('en-US'),
  },
  {
    id: 'city',
    label: 'City',
    minWidth: 170,
    align: 'right',
    format: (value: number) => value.toLocaleString('en-US'),
  },
  {
    id: 'state',
    label: 'State',
    minWidth: 170,
    align: 'right',
    format: (value: number) => value.toFixed(2),
  },
  {
    id: 'website_url',
    label: 'URL',
    minWidth: 170,
    align: 'right',
    format: (value: number) => value.toFixed(2),
  },
];

const BreweryListComponent = () => {

    const { breweries } = useFetchBreweries();

    
      const [cityFilter, setCityFilter] = useState("");
      const [searchFilter, setSearchFilter] = useState("");
      const [searchLoading, setSearchLoading] = useState(false);

      const [rows, setRows] = useState<Brewery[]>(breweries);

      const fetchSearched = async() =>{

          try{
            setSearchLoading(true)
                const response = await axios.get<Brewery[]>(
                    "https://api.openbrewerydb.org/v1/breweries/search?query="+searchFilter
                );
                setRows(response.data)
            }catch (e) {
                const error = e as AxiosError
                console.log('Axios error:', error.response?.status, error.message)
              }finally{
                setSearchLoading(false)
              }
      }

      useEffect(
        ()=>{
            if(!cityFilter || cityFilter.length===0){
                setRows(breweries)
            }else{
                setRows(breweries.filter(c=>c.city.toLowerCase().startsWith(cityFilter.toLowerCase())))
            }
        }
       
      ,[cityFilter, breweries])
      
      
    
      const [page, setPage] = useState(0);
      const [rowsPerPage, setRowsPerPage] = useState(10);
    

      const handleCityFilterChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setCityFilter(event.target.value);
      };

      const handleSearchFilterChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchFilter(event.target.value);
      };
      const handleSearchButtonOnClick = () => {
        if(!searchLoading){
          fetchSearched()
        }
      };
      const handleChangePage = (event: unknown, newPage: number) => {
        setPage(newPage);
      };
      const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(+event.target.value);
        setPage(0);
      };
    
      return (
        <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <Box>
       <MenuIcon />      
      <InputBase
        sx={{ ml: 1, flex: 1 }}
        placeholder="Search By City"
        onChange={handleCityFilterChange}
      />
       <InputBase
        sx={{ ml: 1, flex: 1 }}
        placeholder="Search"
        onChange={handleSearchFilterChange}
      />
          
        <Button variant="contained" onClick={handleSearchButtonOnClick}>Search <SearchIcon /></Button>
        </Box>    
          <TableContainer sx={{ maxHeight: 440 }}>
            <Table stickyHeader aria-label="sticky table">
              <TableHead>
                <TableRow>
                  {columns.map((column) => (
                    <TableCell
                      key={column.id}
                      align={column.align}
                      style={{ minWidth: column.minWidth }}
                    >
                      {column.label}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {rows
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((row) => {
                    return (
                      <TableRow  tabIndex={-1}key={row.id} >
                        {columns.map((column) => {
                           
                         const hrefVal = '/brewery/'+row[column.id];
                          const value = column.id==="id"? <Link href={hrefVal}>{row[column.id]}</Link>:column.id==="website_url"?<Link href={row[column.id]}>{row[column.id]}</Link> :row[column.id];
                          return (
                            <TableCell key={column.id} align={column.align}>
                              {column.format && typeof value === 'number'
                                ? column.format(value)
                                : value}
                            </TableCell>
                          );
                        })}
                      </TableRow>
                    );
                  })}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[10, 25, 100]}
            component="div"
            count={rows.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Paper>
      );
}
export default BreweryListComponent