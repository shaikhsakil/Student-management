import React from 'react';

const StatCard = ({ value, label, icon: Icon, bgColor }) => {
  return (
    <div className="card">
      <div className="card-body">
        <h4 className="mb-2">{value}</h4>
        <span className="text-gray-600">{label}</span>
        <div className="flex-between gap-8 mt-16">
          <span
            className={`flex-shrink-0 w-48 h-48 flex-center rounded-circle text-white text-2xl ${bgColor}`}
          >
            <Icon />
          </span>
        </div>
      </div>
    </div>
  );
};

export default StatCard;
