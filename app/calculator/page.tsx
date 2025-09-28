"use client";

import { useState } from "react";

export default function CalculatorPage() {
  const [formData, setFormData] = useState({
    age: "",
    gender: "male",
    height: "",
    weight: "",
    activity: "sedentary",
    goal: "maintain"
  });

  const [results, setResults] = useState(null);

  const activityLevels = {
    sedentary: { label: "久坐不动", multiplier: 1.2 },
    light: { label: "轻度活动", multiplier: 1.375 },
    moderate: { label: "中度活动", multiplier: 1.55 },
    active: { label: "高度活动", multiplier: 1.725 },
    veryActive: { label: "极高活动", multiplier: 1.9 }
  };

  const goals = {
    lose: { label: "减重", deficit: -500 },
    maintain: { label: "维持", deficit: 0 },
    gain: { label: "增重", surplus: 500 }
  };

  const calculateCalories = () => {
    const { age, gender, height, weight, activity, goal } = formData;
    
    if (!age || !height || !weight) {
      alert("请填写所有必填信息");
      return;
    }

    const ageNum = parseInt(age);
    const heightNum = parseInt(height);
    const weightNum = parseInt(weight);

    // 基础代谢率 (BMR) 计算 - Mifflin-St Jeor 公式
    let bmr;
    if (gender === "male") {
      bmr = 10 * weightNum + 6.25 * heightNum - 5 * ageNum + 5;
    } else {
      bmr = 10 * weightNum + 6.25 * heightNum - 5 * ageNum - 161;
    }

    // 总消耗热量 (TDEE)
    const tdee = bmr * activityLevels[activity].multiplier;

    // 目标热量
    const goalDeficit = goals[goal].deficit || goals[goal].surplus || 0;
    const targetCalories = tdee + goalDeficit;

    // 宏量营养素分配
    const protein = Math.round(weightNum * 1.6); // 每公斤体重1.6g蛋白质
    const proteinCalories = protein * 4;
    const fatCalories = Math.round(targetCalories * 0.25); // 25%脂肪
    const fat = Math.round(fatCalories / 9);
    const carbCalories = targetCalories - proteinCalories - fatCalories;
    const carbs = Math.round(carbCalories / 4);

    setResults({
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      targetCalories: Math.round(targetCalories),
      macros: {
        protein: { grams: protein, calories: proteinCalories, percentage: Math.round((proteinCalories / targetCalories) * 100) },
        carbs: { grams: carbs, calories: carbCalories, percentage: Math.round((carbCalories / targetCalories) * 100) },
        fat: { grams: fat, calories: fatCalories, percentage: Math.round((fatCalories / targetCalories) * 100) }
      }
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50">
      {/* 页面头部 */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            🧮 营养计算器
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
            精准计算您的每日营养需求，制定个性化的健康饮食计划
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 计算表单 */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">基本信息</h2>
            
            <form className="space-y-6">
              {/* 年龄 */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  年龄 *
                </label>
                <input
                  type="number"
                  value={formData.age}
                  onChange={(e) => setFormData({...formData, age: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="请输入您的年龄"
                />
              </div>

              {/* 性别 */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  性别 *
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setFormData({...formData, gender: "male"})}
                    className={`py-3 px-4 rounded-xl font-medium transition-all duration-300 ${
                      formData.gender === "male" 
                        ? "bg-indigo-500 text-white shadow-lg" 
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    👨 男性
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({...formData, gender: "female"})}
                    className={`py-3 px-4 rounded-xl font-medium transition-all duration-300 ${
                      formData.gender === "female" 
                        ? "bg-indigo-500 text-white shadow-lg" 
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    👩 女性
                  </button>
                </div>
              </div>

              {/* 身高体重 */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    身高 (cm) *
                  </label>
                  <input
                    type="number"
                    value={formData.height}
                    onChange={(e) => setFormData({...formData, height: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="170"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    体重 (kg) *
                  </label>
                  <input
                    type="number"
                    value={formData.weight}
                    onChange={(e) => setFormData({...formData, weight: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="65"
                  />
                </div>
              </div>

              {/* 活动水平 */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  活动水平 *
                </label>
                <select
                  value={formData.activity}
                  onChange={(e) => setFormData({...formData, activity: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  {Object.entries(activityLevels).map(([key, level]) => (
                    <option key={key} value={key}>{level.label}</option>
                  ))}
                </select>
              </div>

              {/* 目标 */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  目标 *
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {Object.entries(goals).map(([key, goal]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setFormData({...formData, goal: key})}
                      className={`py-3 px-4 rounded-xl font-medium transition-all duration-300 ${
                        formData.goal === key 
                          ? "bg-indigo-500 text-white shadow-lg" 
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {goal.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 计算按钮 */}
              <button
                type="button"
                onClick={calculateCalories}
                className="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                🧮 计算我的营养需求
              </button>
            </form>
          </div>

          {/* 结果展示 */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">计算结果</h2>
            
            {results ? (
              <div className="space-y-6">
                {/* 基础代谢和总消耗 */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-blue-600">{results.bmr}</div>
                    <div className="text-sm text-blue-700">基础代谢率 (卡路里)</div>
                  </div>
                  <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-green-600">{results.tdee}</div>
                    <div className="text-sm text-green-700">总消耗热量 (卡路里)</div>
                  </div>
                </div>

                {/* 目标热量 */}
                <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">{results.targetCalories}</div>
                  <div className="text-lg text-purple-700">建议每日摄入热量</div>
                </div>

                {/* 宏量营养素 */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">宏量营养素分配</h3>
                  <div className="space-y-4">
                    {/* 蛋白质 */}
                    <div className="flex items-center justify-between p-4 bg-red-50 rounded-xl">
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-red-500 rounded-full mr-3"></div>
                        <span className="font-medium text-gray-800">蛋白质</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-gray-800">{results.macros.protein.grams}g</div>
                        <div className="text-sm text-gray-600">{results.macros.protein.percentage}%</div>
                      </div>
                    </div>

                    {/* 碳水化合物 */}
                    <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-xl">
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-yellow-500 rounded-full mr-3"></div>
                        <span className="font-medium text-gray-800">碳水化合物</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-gray-800">{results.macros.carbs.grams}g</div>
                        <div className="text-sm text-gray-600">{results.macros.carbs.percentage}%</div>
                      </div>
                    </div>

                    {/* 脂肪 */}
                    <div className="flex items-center justify-between p-4 bg-blue-50 rounded-xl">
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
                        <span className="font-medium text-gray-800">脂肪</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-gray-800">{results.macros.fat.grams}g</div>
                        <div className="text-sm text-gray-600">{results.macros.fat.percentage}%</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 建议 */}
                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4">
                  <h4 className="font-semibold text-gray-800 mb-2">💡 健康建议</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• 建议分3-5餐进食，保持血糖稳定</li>
                    <li>• 多选择全谷物、瘦肉和新鲜蔬菜</li>
                    <li>• 保持充足的水分摄入（每天8杯水）</li>
                    <li>• 定期调整饮食计划以适应身体变化</li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🧮</div>
                <p className="text-gray-600">请填写左侧信息并点击计算按钮</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
