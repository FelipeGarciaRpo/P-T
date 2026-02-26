import { useState } from 'react';
import { Table, Avatar, Input } from 'antd';
import { SearchOutlined, LogoutOutlined, UserOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useMarvelCharacters } from '../../hooks/useMarvelCharacters';
import ModalCharacter from '../../components/modalCharacter/modalCharacter';
import BattleScene from '../../components/battle/battleScene';
import './dashboard.css';

export default function Dashboard() {
  const navigate = useNavigate();
  const { characters, loading } = useMarvelCharacters();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedChar, setSelectedChar] = useState(null);

const handleLogout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  navigate('/landing');
};

  const filteredData = characters.filter((char) =>
    char.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    {
      title: '',
      dataIndex: 'thumbnail',
      key: 'avatar',
      width: 72,
      render: (thumb) => (
        <Avatar
          src={thumb?.path || undefined}
          size={50}
          shape="square"
          className="char-avatar"
          icon={<UserOutlined />}
        />
      ),
    },
    {
      title: 'Personaje',
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
      render: (text) => <span className="char-name">{text}</span>,
    },
    {
      title: 'Descripción',
      dataIndex: 'description',
      key: 'description',
      responsive: ['md'],
      render: (desc) =>
        desc ? (
          <span className="char-desc">{desc.substring(0, 110)}…</span>
        ) : (
          <span className="char-desc no-desc">Sin descripción disponible</span>
        ),
    },
    {
      title: '',
      key: 'action',
      width: 120,
      render: (_, record) => (
        <button className="detail-btn" onClick={() => setSelectedChar(record)}>
          Ver Detalle
        </button>
      ),
    },
  ];



  return (
    <div className="dash-root">
      <header className="dash-navbar">
        <div className="dash-navbar-inner">
          <div className="dash-logo">
            <span className="dash-logo-badge">MARVEL</span>
            <span className="dash-logo-text">Characters</span>
          </div>
          <div className="dash-search-wrap">
            <Input
              placeholder="Buscar personaje..."
              prefix={<SearchOutlined style={{ color: '#666' }} />}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              allowClear
              className="dash-search"
            />
          </div>
          <button className="dash-logout" onClick={handleLogout}>
            <LogoutOutlined />
            <span>Salir</span>
          </button>
        </div>
      </header>
      <section className="dash-battle-hero">
        <BattleScene />
      </section>
      <main className="dash-main">
        <div className="dash-section-header">
          <div className="dash-section-text">
            <p className="dash-section-eyebrow">Base de datos</p>
            <h2 className="dash-section-title">
              PERSONAJES <span className="dash-red">MARVEL</span>
            </h2>
          </div>
          <div className="dash-stats">
            <div className="stat-card">
              <span className="stat-number">{characters.length}</span>
              <span className="stat-label">Total</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">
                {characters.filter((c) => c.description).length}
              </span>
              <span className="stat-label">Con desc.</span>
            </div>
            <div className="stat-card">
              <span className="stat-number stat-number--filtered">{filteredData.length}</span>
              <span className="stat-label">Resultados</span>
            </div>
          </div>
        </div>
        <div className="dash-table-wrap">
          <Table
            columns={columns}
            dataSource={filteredData}
            rowKey="id"
            loading={loading}
            pagination={{ pageSize: 8, showSizeChanger: false }}
            className="dash-table"
            rowClassName="dash-table-row"
          />
        </div>
      </main>
      {selectedChar && (
        <ModalCharacter
          character={selectedChar}
          onClose={() => setSelectedChar(null)}
        />
      )}
    </div>
  );
}