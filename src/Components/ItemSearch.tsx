import { TextField } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import type { StoreType } from "../store";
import { setSearchString } from "../store/slices/itemsSlice";

export const ItemSearch = () => {
  const dispatch = useDispatch();
  const searchString = useSelector(
    (state: StoreType) => state.items.searchString
  );

  function handleSearchChange(e: React.ChangeEvent<HTMLInputElement>) {
    dispatch(setSearchString(e.target.value));
  }

  return (
    <TextField
      label="Search"
      fullWidth
      margin="dense"
      value={searchString}
      onChange={handleSearchChange}
    />
  );
};
