import React, { useState } from "react";
import mealSuggestions from "./mealSuggestions";
import "./App.css"; // Đảm bảo bạn đã import CSS thuần

const CaloriesCalculator = () => {
  const [caloriesNeeded, setCaloriesNeeded] = useState(null);
  const [weeklyMealPlan, setWeeklyMealPlan] = useState([]);

  const mealCategories = {
    breakfast: "Bữa sáng",
    lunch: "Bữa trưa",
    dinner: "Bữa tối",
    snacks: "Bữa ăn nhẹ",
  };

  const daysOfWeek = [
    "Thứ Hai",
    "Thứ Ba",
    "Thứ Tư",
    "Thứ Năm",
    "Thứ Sáu",
    "Thứ Bảy",
    "Chủ Nhật",
  ];

  const calculateCalories = (event) => {
    event.preventDefault();
    const { weight, height, age, activityLevel, gender } = event.target.elements;

    const BMR =
      gender.value === "male"
        ? 10 * parseFloat(weight.value) +
          6.25 * parseFloat(height.value) -
          5 * parseFloat(age.value) +
          5
        : 10 * parseFloat(weight.value) +
          6.25 * parseFloat(height.value) -
          5 * parseFloat(age.value) -
          161;

    const totalCalories = Math.round(BMR * parseFloat(activityLevel.value));
    setCaloriesNeeded(totalCalories);
    generateWeeklyMealPlan(totalCalories);
  };

  const generateWeeklyMealPlan = (calories) => {
    const calorieLimit = calories / 4;
    const planForWeek = [];

    for (let i = 0; i < 7; i++) {
      const dailyMealPlan = {
        breakfast: getMealsWithinLimit(mealSuggestions.breakfast, calorieLimit),
        lunch: getMealsWithinLimit(mealSuggestions.lunch, calorieLimit),
        dinner: getMealsWithinLimit(mealSuggestions.dinner, calorieLimit),
        snacks: getMealsWithinLimit(mealSuggestions.snacks, calorieLimit),
      };
      planForWeek.push(dailyMealPlan);
    }

    setWeeklyMealPlan(planForWeek);
  };

  const getMealsWithinLimit = (items = [], calorieLimit) => {
    let totalCalories = 0;
    let selectedMeals = [];

    const shuffled = Array.isArray(items)
      ? [...items].sort(() => 0.5 - Math.random())
      : [];

    for (const item of shuffled) {
      if (totalCalories + item.calories <= calorieLimit) {
        selectedMeals.push(item);
        totalCalories += item.calories;
      }
    }

    return selectedMeals;
  };

  const renderMealPlanForDay = (dayIndex, meals) => (
    <div className="card" key={dayIndex}>
      <div className="card-header">{daysOfWeek[dayIndex]}</div>
      <div className="card-body">
        <div className="meal-grid">
          {Object.keys(mealCategories).map((category) => (
            <div className="meal-block" key={category}>
              <h4>{mealCategories[category]}</h4>
              <ol>
                {meals[category].map((item, index) => (
                  <li key={index}>
                        <div className="meal-item">
                          {item.image && (
                            <img src={item.image} alt={item.name} className="meal-img" />
                          )}
                          <div>
                            <strong>{item.name}</strong> — {item.calories} calo
                            {item.dishes ? (
                              <ul className="sub-dishes">
                                {item.dishes.map((dish, i) => (
                              <li key={i}>
                                <img src={dish.image} alt={dish.name} className="sub-img" />
                                <div>
                                  <strong>{dish.name}</strong> — {dish.calories} calo
                                  <p className="desc">{dish.recipe}</p>
                                  <p className="meta">
                                    {dish.time && <>{dish.time} | </>}
                                    {dish.price && <>{dish.price}</>}
                                  </p>
                                </div>
                              </li>
                            ))}
                              </ul>
                            ) : (
                              <>
                                {item.recipe && <p className="desc">{item.recipe}</p>}
                                <p className="meta">
                                  {item.time && <>{item.time} | </>}
                                  {item.price && <>{item.price}</>}
                                </p>
                              </>
                            )}
                          </div>
                        </div>
                      </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="container">
      <h1>🍱 Gợi ý thực đơn cho tuần</h1>

      <form onSubmit={calculateCalories}>
        <div className="form-row">
          <div className="form-group">
            <label>Cân nặng (kg)</label>
            <input type="number" name="weight" min="0" required />
          </div>
          <div className="form-group">
            <label>Chiều cao (cm)</label>
            <input type="number" name="height" min="0" required />
          </div>
          <div className="form-group">
            <label>Tuổi</label>
            <input type="number" name="age" min="0" required />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Mức độ hoạt động</label>
            <select name="activityLevel" required>
              <option value="1.2">Ít hoặc không hoạt động</option>
              <option value="1.375">Hoạt động nhẹ (1–3 ngày/tuần)</option>
              <option value="1.55">Hoạt động vừa phải (3–5 ngày/tuần)</option>
              <option value="1.725">Hoạt động cao (6–7 ngày/tuần)</option>
              <option value="1.9">
                Hoạt động rất cao (2 lần/ngày hoặc công việc nặng)
              </option>
            </select>
          </div>
          <div className="form-group">
            <label>Giới tính</label>
            <select name="gender" required>
              <option value="male">Nam</option>
              <option value="female">Nữ</option>
            </select>
          </div>
        </div>

        <button type="submit">Gợi ý thực đơn</button>
      </form>

      {caloriesNeeded && (
        <div className="result">
          <h3>
            Nhu cầu calo hàng ngày của bạn:{" "}
            <span className="highlight">{caloriesNeeded}</span> calo
          </h3>
        </div>
      )}

      {weeklyMealPlan.length > 0 && (
        <div className="weekly-plan">
          <h2>Kế hoạch bữa ăn hàng tuần</h2>
          {weeklyMealPlan.map((dailyMealPlan, index) =>
            renderMealPlanForDay(index, dailyMealPlan)
          )}
        </div>
      )}
    </div>
  );
};

export default CaloriesCalculator;
