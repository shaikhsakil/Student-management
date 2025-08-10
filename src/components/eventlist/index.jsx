import React, { useState } from 'react';
import { SquaresFour, MagicWand, Briefcase, DotsThreeOutline } from "@phosphor-icons/react";
import { Button, Menu, MenuItem } from "@mui/material";
import { Link } from "react-router-dom";

const initialEvents = [
  {
    dateLabel: "Today",
    items: [
      {
        id: 1,
        icon: <SquaresFour />,
        title: "Element of design test",
        time: "10:00 - 11:00 AM"
      }
    ]
  },
  {
    dateLabel: "Sat, Aug 24",
    items: [
      {
        id: 2,
        icon: <MagicWand />,
        title: "Design Principles test",
        time: "10:00 - 11:00 AM"
      },
      {
        id: 3,
        icon: <Briefcase />,
        title: "Prepare Job Interview",
        time: "09:00 - 10:00 AM"
      }
    ]
  }
];

export default function EventsList() {
  const [events, setEvents] = useState(initialEvents);
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [activeMenuId, setActiveMenuId] = useState(null);

  const handleClick = (event, id) => {
    setMenuAnchor(event.currentTarget);
    setActiveMenuId(id);
  };

  const handleClose = () => {
    setMenuAnchor(null);
    setActiveMenuId(null);
  };

  const handleRemove = (eventId) => {
    // Remove the event from the correct date group
    const updatedEvents = events.map(group => ({
      ...group,
      items: group.items.filter(item => item.id !== eventId)
    }))
    .filter(group => group.items.length > 0); // remove empty date groups

    setEvents(updatedEvents);
    handleClose();
  };

  return (
    <div>
      <div className="mt-24 mb-24">
        {events.map((day, index) => (
          <div key={index} className="mt-24 first:mt-0">
            <div className="flex-align mb-8 gap-16">
              <span className="text-sm text-gray-300 flex-shrink-0">{day.dateLabel}</span>
              <span className="border border-gray-50 border-dashed flex-grow-1"></span>
            </div>

            {day.items.map((event) => (
              <div key={event.id} className="event-item bg-gray-50 rounded-8 p-16 mt-0 first:mt-0">
                <div className="flex-between gap-4">
                  <div className="flex-align gap-8">
                    <span className="icon d-flex w-44 h-44 bg-white rounded-8 flex-center text-2xl">
                      {event.icon}
                    </span>
                    <div>
                      <h6 className="mb-2">{event.title}</h6>
                      <span>{event.time}</span>
                    </div>
                  </div>

                  {/* Dropdown Menu */}
                  <div className="dropdown flex-shrink-0">
                    <Button
                      aria-controls={activeMenuId === event.id ? 'basic-menu' : undefined}
                      aria-haspopup="true"
                      aria-expanded={activeMenuId === event.id ? 'true' : undefined}
                      onClick={(e) => handleClick(e, event.id)}
                      className="text-gray-400 text-xl d-flex rounded-4 p-0 min-w-[10px]"
                    >
                      <DotsThreeOutline />
                    </Button>
                    <Menu
                      id="basic-menu"
                      anchorEl={menuAnchor}
                      open={activeMenuId === event.id}
                      onClose={handleClose}
                      slotProps={{
                        list: {
                          'aria-labelledby': 'basic-button',
                        },
                      }}
                    >
                      <MenuItem onClick={() => handleRemove(event.id)}>Remove</MenuItem>
                    </Menu>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}

        {events.length > 0 && (
          <Link to="/" className="btn btn-main w-100 mt-24">
            All Events
          </Link>
        )}
      </div>
    </div>
  );
}
