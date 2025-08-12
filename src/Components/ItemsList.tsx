import {
  Card,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Paper,
  Typography,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useDispatch, useSelector } from "react-redux";
import type { StoreType } from "../store";
import { removeItem, setSearchString } from "../store/slices/itemsSlice";

export const ItemsList = () => {
  const dispatch = useDispatch();
  const itemsList = useSelector((state: StoreType) => state.items.items);
  const searchString = useSelector(
    (state: StoreType) => state.items.searchString
  );

  const filteredItems = itemsList.filter((item) =>
    item.name.toLowerCase().includes(searchString.toLowerCase())
  );

  function handleDeleteItem(id: string | undefined) {
    if (id) {
      dispatch(removeItem(id));
    }
  }

  return (
    <>
      <List>
        {itemsList.length > 0 ? (
          filteredItems.map((item) => (
            <ListItem
              key={item.id}
              sx={{ p: 0 }}
              secondaryAction={
                <IconButton onClick={() => handleDeleteItem(item.id)}>
                  <DeleteIcon sx={{ color: "red" }} />
                </IconButton>
              }
            >
              <Paper sx={{ m: 1, px: 2, py: 1, width: "100%" }} elevation={6}>
                <ListItemText
                  primary={item.name}
                  secondary={`Amount: ${
                    item.amount
                  } | Price: $ ${item.price.toFixed(2)}`}
                ></ListItemText>
              </Paper>
            </ListItem>
          ))
        ) : (
          <Typography sx={{ mt: 2 }}> Please add new item</Typography>
        )}
      </List>
      <Card sx={{mt:2, p:2, textAlign:"left"}} elevation={6}>
        <Typography>Total items: {filteredItems.length}</Typography>
        <Typography>Tootal amount: {filteredItems.reduce((total, item)=>total+item.amount,0)}</Typography>
        <Typography>Tootal value: $ {filteredItems.reduce((total, item)=>total+(item.price*item.amount),0).toFixed(2)}</Typography>

      </Card>
    </>
  );
};
