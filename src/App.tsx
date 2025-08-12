
import { Container, Typography } from "@mui/material";
import { ItemForm } from "./Components/ItemForm";
import { ItemSearch } from "./Components/ItemSearch";
import { ItemsList } from "./Components/ItemsList";

function App() {
  return (
    <>
      <Container
        maxWidth="sm"
        sx={{
          heigth: "80vh",
          marginTop: "48px",
        }}
      >

        <Typography variant="h4" gutterBottom>Online shop admin</Typography>
        <ItemForm/>
        
        <Typography variant="h5" gutterBottom sx={{mt:4}}>My Items</Typography>
        <ItemSearch/>
        <ItemsList/>
      </Container>
    </>
  );
}

export default App;
