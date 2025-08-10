import React from 'react';
import { Row, Col } from 'react-bootstrap';
import StatCard from '.';

// Icons
import { BookOpen, Certificate, GraduationCap, UsersThree } from '@phosphor-icons/react';

const statsData = [
  {
    value: '2000',
    label: 'Total Students',
    icon: BookOpen,
    bgColor: 'bg-main-600',
  },
  {
    value: '1800',
    label: 'Active Students',
    icon: Certificate,
    bgColor: 'bg-main-two-600',
  },
  {
    value: '1500',
    label: "Today's Attendance",
    icon: GraduationCap,
    bgColor: 'bg-purple-600',
  },
  {
    value: '18k+',
    label: 'Community Support',
    icon: UsersThree,
    bgColor: 'bg-warning-600',
  },
];

const StatsRow = () => {
  return (
    <Row>
      {statsData.map((stat, index) => (
        <Col key={index} xxl={3} sm={6}>
          <StatCard {...stat} />
        </Col>
      ))}
    </Row>
  );
};

export default StatsRow;
