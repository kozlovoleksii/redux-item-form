import { Box, Button, TextField } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { resetItemForm, setItemAmount, setItemName, setItemPrice } from "../store/slices/itemFormSlice";
import { addItem } from "../store/slices/itemsSlice";
import type { StoreType } from "../store";
import { useState } from "react";

type Errors = { name?: string; amount?: string; price?: string };

export const ItemForm = () => {
  const dispatch = useDispatch();
  const itemForm = useSelector((state: StoreType) => state.itemForm);
  const [errors, setErrors] = useState<Errors>({});

  function validate(values = itemForm): Errors {
    const e: Errors = {};
    if (!values.name?.trim()) e.name = "Name is required";
    if (values.amount == null || values.amount <= 0) e.amount = "Amount must be > 0";
    if (values.price == null || values.price <= 0) e.price = "Price must be > 0";
    return e;
  }

  function handleNameChange(e: React.ChangeEvent<HTMLInputElement>) {
    const v = e.target.value;
    dispatch(setItemName(v));
    if (errors.name && v.trim()) setErrors(prev => ({ ...prev, name: undefined }));
  }

  function handleAmoutChange(e: React.ChangeEvent<HTMLInputElement>) {
    const v = e.target.value;
    const num = v === "" ? undefined : Number(v);
    dispatch(setItemAmount(num));
    if (errors.amount && num !== undefined && num > 0) setErrors(prev => ({ ...prev, amount: undefined }));
  }

  function handlePriceChange(e: React.ChangeEvent<HTMLInputElement>) {
    const v = e.target.value;
    const num = v === "" ? undefined : Number(v);
    dispatch(setItemPrice(num));
    if (errors.price && num !== undefined && num > 0) setErrors(prev => ({ ...prev, price: undefined }));
  }

  function handleAddNewItem() {
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }

    dispatch(addItem({
      name: itemForm.name.trim(),
      amount: itemForm.amount!,
      price: itemForm.price!,
    }));
    dispatch(resetItemForm());
    setErrors({});
  }

  return (
    <>
      <TextField
        label="Name"
        fullWidth
        margin="dense"
        value={itemForm.name}
        onChange={handleNameChange}
        error={!!errors.name}
        helperText={errors.name}
      />

      <TextField
        label="Amount"
        type="number"
        fullWidth
        margin="dense"
        value={itemForm.amount ?? ""}
        onChange={handleAmoutChange}
        error={!!errors.amount}
        helperText={errors.amount}
      />

      <TextField
        label="Price"
        type="number"
        fullWidth
        margin="dense"
        value={itemForm.price ?? ""}
        onChange={handlePriceChange}
        error={!!errors.price}
        helperText={errors.price}
      />

      <Box sx={{ textAlign: "right", mt: 1 }}>
        <Button
          variant="contained"
          style={{ backgroundColor: "lightgreen" }}
          onClick={handleAddNewItem}
        
        >
          Add item
        </Button>
      </Box>
    </>
  );
};
