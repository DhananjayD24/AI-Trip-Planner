import { Coffee, Utensils, Moon } from "lucide-react";

function MealIcon({ type }) {
  if (type === "breakfast") {
    return <Coffee size={20} />;
  }

  if (type === "lunch") {
    return <Utensils size={20} />;
  }

  return <Moon size={20} />;
}

export default MealIcon;