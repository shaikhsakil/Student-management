import React, { useState } from 'react';
import { Button, Menu, MenuItem } from '@mui/material';
import { DotsThreeOutlineVertical } from "@phosphor-icons/react"; // Make sure this is installed and correct

const ActionMenu = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <Button
        id="basic"
        aria-controls={open ? 'basic-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={handleClick}
        className='text-gray-400 text-xl d-flex rounded-4 p-0 min-w-[10px]'
      >
        <DotsThreeOutlineVertical size={20} />
      </Button>
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          'aria-labelledby': 'basic',
        }}
      >
        <MenuItem onClick={handleClose}>Remove</MenuItem>
      </Menu>
    </>
  );
};

export default ActionMenu;
