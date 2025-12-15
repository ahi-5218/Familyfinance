import React from "react";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import Summary from "../components/Summary";

function Dashboard() {
  return (
    <div style={{ padding: "20px" }}>
      <ExpenseForm />
      <Summary />
      <ExpenseList />
    </div>
  );
}

export default Dashboard;
