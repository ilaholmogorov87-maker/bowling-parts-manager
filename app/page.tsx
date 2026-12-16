
"use client";

import { useState } from "react";

type Part = {
  id: number;
  name: string;
  code: string;
  category: string;
  quantity: number;
  minimum: number;
};

export default function Home() {
  const [parts, setParts] = useState<Part[]>([
    { id: 1, name: "Ремень привода", code: "AMF-001", category: "Привод", quantity: 4, minimum: 2 },
    { id: 2, name: "Микровыключатель", code: "AMF-002", category: "Электрика", quantity: 8, minimum: 3 },
    { id: 3, name: "Пружина захвата", code: "AMF-003", category: "Захваты", quantity: 1, minimum: 2 }
  ]);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [category, setCategory] = useState("Механика");
  const [history, setHistory] = useState<string[]>([]);

  function addPart(e: React.FormEvent) {
    e.preventDefault();
    setParts(old => [...old, {
      id: Date.now(),
      name,
      code,
      category,
      quantity: Number(quantity),
      minimum: 1
    }]);
    setName("");
    setCode("");
    setQuantity("1");
    setShowForm(false);
  }

  function changeStock(id: number, amount: number) {
    const part = parts.find(p => p.id === id);
    if (!part || part.quantity + amount < 0) return;

    setParts(old => old.map(p =>
      p.id === id ? { ...p, quantity: p.quantity + amount } : p
    ));

    setHistory(old => [
      `${new Date().toLocaleString("ru-RU")} — ${part.name}: ${amount > 0 ? "приход" : "списание"} ${Math.abs(amount)} шт.`,
      ...old
    ]);
  }

  const filtered = parts.filter(p =>
    `${p.name} ${p.code} ${p.category}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="shell">
      <header className="topbar">
        <div className="brand">
          <div className="brandIcon">⚙</div>
          <div>
            <b>Bowling Parts Manager</b>
            <span>УЧЁТ ЗАПЧАСТЕЙ · AMF 90 XLI</span>
          </div>
        </div>
      </header>

      <section className="welcome">
        <div>
          <div className="eyebrow">ПАНЕЛЬ МЕХАНИКА</div>
          <h1>Склад запчастей</h1>
          <p>Управление запасами боулинг-центра</p>
        </div>
        <button className="primary" onClick={() => setShowForm(true)}>
          + Добавить деталь
        </button>
      </section>

      <section className="stats">
        <div className="stat panel">
          <span>Позиций</span>
          <strong>{parts.length}</strong>
        </div>
        <div className="stat panel">
          <span>Всего деталей</span>
          <strong>{parts.reduce((s, p) => s + p.quantity, 0)}</strong>
        </div>
        <div className="stat panel">
          <span>Мало на складе</span>
          <strong>{parts.filter(p => p.quantity <= p.minimum).length}</strong>
        </div>
      </section>

      <section className="panel inventory">
        <div className="sectionHead">
          <div>
            <h2>Запчасти</h2>
            <p>Каталог комплектующих</p>
          </div>
          <input
            placeholder="Поиск запчастей..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="tableWrap">
          <table>
            <thead>
              <tr>
                <th>Наименование</th>
                <th>Артикул</th>
                <th>Категория</th>
                <th>Остаток</th>
                <th>Операции</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id}>
                  <td><b>{p.name}</b></td>
                  <td>{p.code}</td>
                  <td>{p.category}</td>
                  <td>
                    <span className={p.quantity <= p.minimum ? "quantity low" : "quantity"}>
                      {p.quantity} шт.
                    </span>
                  </td>
                  <td>
                    <div className="rowActions">
                      <button onClick={() => changeStock(p.id, 1)}>+ Приход</button>
                      <button onClick={() => changeStock(p.id, -1)}>− Списание</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div className="empty">Ничего не найдено</div>}
        </div>
      </section>

      {showForm && (
        <div className="modalBackdrop">
          <form className="modal panel" onSubmit={addPart}>
            <h2>Добавить запчасть</h2>
            <label>Название
              <input required value={name} onChange={e => setName(e.target.value)} />
            </label>
            <label>Артикул
              <input value={code} onChange={e => setCode(e.target.value)} />
            </label>
            <label>Категория
              <input value={category} onChange={e => setCategory(e.target.value)} />
            </label>
            <label>Количество
              <input type="number" min="0" value={quantity} onChange={e => setQuantity(e.target.value)} />
            </label>
            <button className="primary">Сохранить</button>
            <button type="button" onClick={() => setShowForm(false)}>Отмена</button>
          </form>
        </div>
      )}

      <section className="panel inventory" style={{ marginTop: 20 }}>
        <h2>История операций</h2>
        {history.length === 0
          ? <p>Операций пока нет</p>
          : history.map((item, i) => <p key={i}>{item}</p>)
        }
      </section>

      <footer>Bowling Parts Manager · AMF 90 XLI</footer>
    </main>
  );
}
