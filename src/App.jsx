import { useState, useEffect, useRef } from "react";
 
const workouts = {
  A: {
    name: "Тренировка A",
    focus: "Грудь + Плечи",
    color: "#3B82F6",
    exercises: [
      { id: 1, name: "Жим штанги лёжа", sets: 4, reps: "6–8", key: true },
      { id: 2, name: "Жим гантелей на наклонной скамье", sets: 3, reps: "10–12" },
      { id: 3, name: "Жим гантелей стоя (плечи)", sets: 3, reps: "10–12" },
      { id: 4, name: "Разведения гантелей в стороны", sets: 3, reps: "15" },
      { id: 5, name: "Сведение в тренажёре / кроссовер", sets: 3, reps: "12–15" },
      { id: 6, name: "Пресс (планка или скручивания)", sets: 3, reps: "–" },
    ],
  },
  B: {
    name: "Тренировка B",
    focus: "Спина + Ноги",
    color: "#10B981",
    exercises: [
      { id: 1, name: "Приседания со штангой", sets: 4, reps: "8–10", key: true },
      { id: 2, name: "Румынская тяга", sets: 3, reps: "10" },
      { id: 3, name: "Тяга верхнего блока", sets: 4, reps: "10–12" },
      { id: 4, name: "Горизонтальная тяга (блок)", sets: 4, reps: "10–12" },
      { id: 5, name: "Face pull (тяга к лицу)", sets: 3, reps: "15" },
      { id: 6, name: "Сгибания ног в тренажёре", sets: 3, reps: "12" },
      { id: 7, name: "Планка", sets: 3, reps: "45–60 сек" },
    ],
  },
  C: {
    name: "Тренировка C",
    focus: "Грудь (объём) + Руки",
    color: "#8B5CF6",
    exercises: [
      { id: 1, name: "Жим гантелей лёжа", sets: 3, reps: "10–12" },
      { id: 2, name: "Отжимания на брусьях", sets: 3, reps: "8–12" },
      { id: 3, name: "Кроссовер", sets: 3, reps: "12–15" },
      { id: 4, name: "Сгибания гантелей с супинацией", sets: 3, reps: "10–12" },
      { id: 5, name: "Трицепс на верхнем блоке", sets: 3, reps: "12–15" },
      { id: 6, name: "Пресс (скручивания или подъём ног)", sets: 3, reps: "–" },
    ],
  },
};
 
const REST_TIME = 90;
 
function RestTimer({ onClose }) {
  const [seconds, setSeconds] = useState(REST_TIME);
  const intervalRef = useRef(null);
 
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          clearInterval(intervalRef.current);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, []);
 
  const pct = ((REST_TIME - seconds) / REST_TIME) * 100;
  const r = 44;
  const circ = 2 * Math.PI * r;
 
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100
    }}>
      <div style={{
        background: "#1a1a2e", borderRadius: 24, padding: "40px 48px",
        textAlign: "center", boxShadow: "0 24px 64px rgba(0,0,0,0.5)"
      }}>
        <div style={{ color: "#888", fontSize: 13, letterSpacing: 2, marginBottom: 20, textTransform: "uppercase" }}>
          Отдых
        </div>
        <svg width="120" height="120" style={{ display: "block", margin: "0 auto 20px" }}>
          <circle cx="60" cy="60" r={r} fill="none" stroke="#2a2a4a" strokeWidth="6" />
          <circle
            cx="60" cy="60" r={r} fill="none" stroke="#3B82F6" strokeWidth="6"
            strokeDasharray={circ}
            strokeDashoffset={circ - (circ * pct) / 100}
            strokeLinecap="round"
            transform="rotate(-90 60 60)"
            style={{ transition: "stroke-dashoffset 1s linear" }}
          />
          <text x="60" y="68" textAnchor="middle" fill="white" fontSize="28" fontWeight="700">
            {seconds}
          </text>
        </svg>
        <div style={{ color: "#888", fontSize: 13, marginBottom: 24 }}>секунд осталось</div>
        <button onClick={onClose} style={{
          background: "#2a2a4a", border: "none", color: "#aaa",
          padding: "10px 28px", borderRadius: 20, cursor: "pointer", fontSize: 14
        }}>
          Пропустить
        </button>
      </div>
    </div>
  );
}
 
function SetButton({ done, onClick, index }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: 36, height: 36, borderRadius: "50%",
        border: done ? "none" : "2px solid #333",
        background: done ? "#3B82F6" : "transparent",
        color: done ? "white" : "#555",
        fontSize: 13, fontWeight: 700, cursor: "pointer",
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "all 0.2s"
      }}
    >
      {done ? "✓" : index + 1}
    </button>
  );
}
 
function ExerciseCard({ exercise, accent, completedSets, onSetDone, totalSets }) {
  const allDone = completedSets >= totalSets;
  return (
    <div style={{
      background: allDone ? "rgba(59,130,246,0.08)" : "#141424",
      border: `1px solid ${allDone ? accent + "40" : "#222"}`,
      borderRadius: 16, padding: "18px 20px", marginBottom: 12,
      transition: "all 0.3s"
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
        <div>
          <div style={{
            color: allDone ? "#888" : "white",
            fontSize: 15, fontWeight: 600, marginBottom: 4,
            textDecoration: allDone ? "line-through" : "none"
          }}>
            {exercise.key && <span style={{
              display: "inline-block", background: accent, color: "white",
              fontSize: 9, padding: "2px 6px", borderRadius: 4, marginRight: 8,
              verticalAlign: "middle", letterSpacing: 1
            }}>КЛЮЧЕВОЕ</span>}
            {exercise.name}
          </div>
          <div style={{ color: accent, fontSize: 13 }}>
            {totalSets} подхода × {exercise.reps}
          </div>
        </div>
        {allDone && <span style={{ color: accent, fontSize: 20 }}>✓</span>}
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        {Array.from({ length: totalSets }).map((_, i) => (
          <SetButton
            key={i}
            index={i}
            done={completedSets > i}
            onClick={() => onSetDone(i)}
          />
        ))}
      </div>
    </div>
  );
}
 
function WorkoutScreen({ workoutKey, onBack, weights, onWeightUpdate }) {
  const workout = workouts[workoutKey];
  const accent = workout.color;
  const [completed, setCompleted] = useState({});
  const [showRest, setShowRest] = useState(false);
  const [editingWeight, setEditingWeight] = useState(null);
  const [tempWeight, setTempWeight] = useState("");
 
  const totalSetsAll = workout.exercises.reduce((s, e) => s + e.sets, 0);
  const doneSetsAll = Object.values(completed).reduce((s, v) => s + v, 0);
  const progress = totalSetsAll > 0 ? (doneSetsAll / totalSetsAll) * 100 : 0;
 
  function handleSetDone(exId, setIndex, totalSets) {
    const current = completed[exId] || 0;
    if (setIndex === current) {
      setCompleted((prev) => ({ ...prev, [exId]: current + 1 }));
      if (current + 1 < totalSets) setShowRest(true);
    } else if (setIndex < current) {
      setCompleted((prev) => ({ ...prev, [exId]: setIndex }));
    }
  }
 
  function startEditWeight(exId, currentWeight) {
    setEditingWeight(exId);
    setTempWeight(currentWeight || "");
  }
 
  function saveWeight(exId) {
    onWeightUpdate(workoutKey, exId, tempWeight);
    setEditingWeight(null);
  }
 
  const allDone = doneSetsAll >= totalSetsAll;
 
  return (
    <div style={{ minHeight: "100vh", background: "#0d0d1a", color: "white", padding: "0 0 80px" }}>
      {showRest && <RestTimer onClose={() => setShowRest(false)} />}
 
      <div style={{
        background: "#141424", borderBottom: "1px solid #222",
        padding: "16px 20px", display: "flex", alignItems: "center", gap: 16, position: "sticky", top: 0, zIndex: 10
      }}>
        <button onClick={onBack} style={{
          background: "#222", border: "none", color: "#aaa",
          width: 36, height: 36, borderRadius: "50%", cursor: "pointer", fontSize: 18
        }}>←</button>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 18, fontWeight: 700 }}>{workout.name}</div>
          <div style={{ color: "#888", fontSize: 13 }}>{workout.focus}</div>
        </div>
        <div style={{ color: accent, fontWeight: 700, fontSize: 15 }}>
          {doneSetsAll}/{totalSetsAll}
        </div>
      </div>
 
      <div style={{ padding: "0 20px" }}>
        <div style={{ height: 3, background: "#222", margin: "16px 0", borderRadius: 2 }}>
          <div style={{
            height: "100%", background: accent, borderRadius: 2,
            width: `${progress}%`, transition: "width 0.4s ease"
          }} />
        </div>
 
        {allDone && (
          <div style={{
            background: `${accent}20`, border: `1px solid ${accent}40`,
            borderRadius: 16, padding: "16px 20px", marginBottom: 16, textAlign: "center"
          }}>
            <div style={{ fontSize: 28, marginBottom: 4 }}>🎉</div>
            <div style={{ color: accent, fontWeight: 700, fontSize: 16 }}>Тренировка завершена!</div>
            <div style={{ color: "#888", fontSize: 13, marginTop: 4 }}>Отличная работа</div>
          </div>
        )}
 
        {workout.exercises.map((ex) => {
          const w = weights?.[workoutKey]?.[ex.id];
          return (
            <div key={ex.id}>
              <ExerciseCard
                exercise={ex}
                accent={accent}
                completedSets={completed[ex.id] || 0}
                totalSets={ex.sets}
                onSetDone={(i) => handleSetDone(ex.id, i, ex.sets)}
              />
              <div style={{ marginTop: -8, marginBottom: 16, paddingLeft: 4, display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ color: "#555", fontSize: 12 }}>Вес:</span>
                {editingWeight === ex.id ? (
                  <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    <input
                      value={tempWeight}
                      onChange={(e) => setTempWeight(e.target.value)}
                      placeholder="кг"
                      style={{
                        background: "#1e1e38", border: "1px solid #333", color: "white",
                        borderRadius: 8, padding: "4px 10px", width: 70, fontSize: 13
                      }}
                      autoFocus
                    />
                    <button onClick={() => saveWeight(ex.id)} style={{
                      background: accent, border: "none", color: "white",
                      borderRadius: 8, padding: "4px 12px", cursor: "pointer", fontSize: 12
                    }}>Сохранить</button>
                    <button onClick={() => setEditingWeight(null)} style={{
                      background: "#222", border: "none", color: "#888",
                      borderRadius: 8, padding: "4px 10px", cursor: "pointer", fontSize: 12
                    }}>✕</button>
                  </div>
                ) : (
                  <button onClick={() => startEditWeight(ex.id, w)} style={{
                    background: "#1a1a30", border: "1px solid #2a2a4a", color: w ? accent : "#444",
                    borderRadius: 8, padding: "4px 12px", cursor: "pointer", fontSize: 12
                  }}>
                    {w ? `${w} кг ✏️` : "+ добавить вес"}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
 
function WeeklySummary() {
  const muscle = [
    { name: "Грудь", sets: 13, max: 16 },
    { name: "Спина", sets: 8, max: 16 },
    { name: "Ноги", sets: 7, max: 16 },
    { name: "Плечи", sets: 6, max: 16 },
    { name: "Задн. дельта", sets: 3, max: 16 },
    { name: "Бицепс", sets: 3, max: 16 },
    { name: "Трицепс", sets: 3, max: 16 },
    { name: "Пресс", sets: 6, max: 16 },
  ];
 
  return (
    <div style={{ padding: "20px", background: "#0d0d1a", minHeight: "100vh" }}>
      <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 6, color: "white" }}>
        Нагрузка по мышцам
      </div>
      <div style={{ color: "#666", fontSize: 13, marginBottom: 24 }}>Подходов в неделю</div>
      {muscle.map((m) => (
        <div key={m.name} style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ color: "#ccc", fontSize: 14 }}>{m.name}</span>
            <span style={{ color: "white", fontWeight: 700, fontSize: 14 }}>{m.sets}</span>
          </div>
          <div style={{ height: 6, background: "#1e1e30", borderRadius: 3 }}>
            <div style={{
              height: "100%", borderRadius: 3,
              width: `${(m.sets / m.max) * 100}%`,
              background: m.sets >= 10 ? "#3B82F6" : m.sets >= 6 ? "#8B5CF6" : "#374151",
              transition: "width 0.5s ease"
            }} />
          </div>
        </div>
      ))}
 
      <div style={{
        background: "#141424", borderRadius: 16, padding: "18px 20px", marginTop: 32,
        border: "1px solid #222"
      }}>
        <div style={{ color: "#888", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>
          Прогрессия — главное правило
        </div>
        <div style={{ color: "#ddd", fontSize: 14, lineHeight: 1.7 }}>
          <strong style={{ color: "#3B82F6" }}>Жим лёжа и приседания</strong> — каждую неделю добавляй{" "}
          <strong style={{ color: "white" }}>2.5–5 кг</strong>. Не получается — держи вес,
          добирай повторения до верхней границы диапазона. Потом добавляй вес.
        </div>
        <div style={{ color: "#888", fontSize: 13, marginTop: 12 }}>
          Остальные упражнения — прогрессируй раз в 1–2 недели по самочувствию.
        </div>
      </div>
 
      <div style={{
        background: "#141424", borderRadius: 16, padding: "18px 20px", marginTop: 16,
        border: "1px solid #222", textAlign: "center"
      }}>
        <div style={{ color: "#888", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>
          Длительность плана
        </div>
        <div style={{ color: "white", fontSize: 32, fontWeight: 800 }}>8–12</div>
        <div style={{ color: "#666", fontSize: 13 }}>недель</div>
      </div>
    </div>
  );
}
 
export default function App() {
  const [screen, setScreen] = useState("home");
  const [activeWorkout, setActiveWorkout] = useState(null);
  const [tab, setTab] = useState("workouts");
  const [weights, setWeights] = useState({});
 
  function updateWeight(wKey, exId, value) {
    setWeights((prev) => ({
      ...prev,
      [wKey]: { ...(prev[wKey] || {}), [exId]: value },
    }));
  }
 
  if (screen === "workout") {
    return (
      <WorkoutScreen
        workoutKey={activeWorkout}
        onBack={() => setScreen("home")}
        weights={weights}
        onWeightUpdate={updateWeight}
      />
    );
  }
 
  return (
    <div style={{ minHeight: "100vh", background: "#0d0d1a", color: "white", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <div style={{ padding: "24px 20px 12px" }}>
        <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: -0.5 }}>Мои тренировки</div>
        <div style={{ color: "#555", fontSize: 13, marginTop: 2 }}>3 дня в неделю · 8–12 недель</div>
      </div>
 
      {tab === "workouts" ? (
        <div style={{ padding: "8px 20px" }}>
          <div style={{ color: "#555", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>
            Чередуй A → B → C
          </div>
 
          {Object.entries(workouts).map(([key, w]) => {
            const totalSets = w.exercises.reduce((s, e) => s + e.sets, 0);
            const accent = w.color;
            return (
              <button
                key={key}
                onClick={() => { setActiveWorkout(key); setScreen("workout"); }}
                style={{
                  width: "100%", background: "#141424",
                  border: `1px solid #222`, borderRadius: 20,
                  padding: "22px 24px", marginBottom: 14, textAlign: "left",
                  cursor: "pointer", transition: "border-color 0.2s",
                  display: "block"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{
                      display: "inline-block", background: accent + "22",
                      color: accent, fontSize: 11, padding: "3px 10px",
                      borderRadius: 20, letterSpacing: 1, marginBottom: 10, textTransform: "uppercase"
                    }}>
                      {w.name}
                    </div>
                    <div style={{ fontSize: 19, fontWeight: 700, color: "white", marginBottom: 6 }}>
                      {w.focus}
                    </div>
                    <div style={{ color: "#555", fontSize: 13 }}>
                      {w.exercises.length} упражнений · {totalSets} подходов
                    </div>
                  </div>
                  <div style={{
                    width: 44, height: 44, borderRadius: "50%",
                    background: accent + "22", display: "flex",
                    alignItems: "center", justifyContent: "center",
                    color: accent, fontSize: 20, flexShrink: 0
                  }}>
                    ▶
                  </div>
                </div>
 
                <div style={{ marginTop: 16, display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {w.exercises.slice(0, 4).map((ex) => (
                    <span key={ex.id} style={{
                      background: "#1e1e30", color: "#777",
                      fontSize: 11, padding: "4px 10px", borderRadius: 20
                    }}>
                      {ex.name.split("(")[0].trim()}
                    </span>
                  ))}
                  {w.exercises.length > 4 && (
                    <span style={{
                      background: "#1e1e30", color: "#555",
                      fontSize: 11, padding: "4px 10px", borderRadius: 20
                    }}>
                      +{w.exercises.length - 4}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
 
          <div style={{
            background: "#141424", borderRadius: 16, padding: "16px 20px",
            border: "1px solid #222", marginTop: 8
          }}>
            <div style={{ color: "#555", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", marginBottom: 10 }}>
              Расписание
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              {["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map((d, i) => {
                const active = [0, 2, 4].includes(i);
                const labels = ["A", "", "B", "", "C", "", ""];
                return (
                  <div key={d} style={{
                    flex: 1, textAlign: "center",
                    background: active ? "#1e1e38" : "transparent",
                    borderRadius: 10, padding: "8px 0",
                    border: active ? "1px solid #2a2a4a" : "1px solid transparent"
                  }}>
                    <div style={{ fontSize: 10, color: active ? "#aaa" : "#444", marginBottom: 4 }}>{d}</div>
                    <div style={{
                      fontSize: 13, fontWeight: 700,
                      color: active ? (labels[i] === "A" ? "#3B82F6" : labels[i] === "B" ? "#10B981" : "#8B5CF6") : "#333"
                    }}>
                      {labels[i] || "·"}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <WeeklySummary />
      )}
 
      <div style={{
        position: "fixed", bottom: 0, left: 0, right: 0,
        background: "#141424", borderTop: "1px solid #222",
        display: "flex", padding: "12px 0 24px"
      }}>
        {[{ id: "workouts", label: "Тренировки", icon: "💪" }, { id: "stats", label: "Мышцы", icon: "📊" }].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              flex: 1, background: "none", border: "none", cursor: "pointer",
              color: tab === t.id ? "#3B82F6" : "#555", padding: "6px 0"
            }}
          >
            <div style={{ fontSize: 22 }}>{t.icon}</div>
            <div style={{ fontSize: 11, marginTop: 2 }}>{t.label}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
 