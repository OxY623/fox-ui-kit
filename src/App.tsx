import {
  AppstoreOutlined,
  ArrowUpOutlined,
  BellOutlined,
  BookOutlined,
  CheckCircleFilled,
  ClockCircleOutlined,
  CodeOutlined,
  FileTextOutlined,
  FolderOpenOutlined,
  HomeOutlined,
  MoonOutlined,
  MoreOutlined,
  PlusOutlined,
  SearchOutlined,
  SettingOutlined,
  SunOutlined,
  TeamOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons';
import { Avatar, Badge, ConfigProvider, Input, Tag, theme as antdTheme } from 'antd';
import { useMemo, useState } from 'react';
import './App.css';
import CButton from './components/button/CButton/index';

type ThemeMode = 'light' | 'dark';

type Project = {
  name: string;
  description: string;
  icon: string;
  color: string;
  updated: string;
  status: 'В работе' | 'На ревью' | 'Завершён';
  progress: number;
  people: string[];
};

const initialProjects: Project[] = [
  {
    name: 'Fox UI Kit',
    description: 'Компонентная библиотека',
    icon: 'F',
    color: 'fox',
    updated: '5 минут назад',
    status: 'В работе',
    progress: 72,
    people: ['МС', 'АК', 'ИП'],
  },
  {
    name: 'Корпоративный портал',
    description: 'Внутренние продукты',
    icon: 'К',
    color: 'blue',
    updated: 'Сегодня, 10:42',
    status: 'На ревью',
    progress: 48,
    people: ['ЕК', 'ДМ'],
  },
  {
    name: 'Мобильный банк',
    description: 'Клиентское приложение',
    icon: 'М',
    color: 'orange',
    updated: 'Вчера, 16:18',
    status: 'В работе',
    progress: 86,
    people: ['ОС', 'МС', 'АК'],
  },
  {
    name: 'Аналитика продукта',
    description: 'Дашборды и отчёты',
    icon: 'А',
    color: 'green',
    updated: 'Вчера, 12:06',
    status: 'Завершён',
    progress: 100,
    people: ['ИП', 'ЕК'],
  },
];

const navigation = [
  { label: 'Обзор', icon: <HomeOutlined /> },
  { label: 'Проекты', icon: <FolderOpenOutlined />, count: '8' },
  { label: 'Команда', icon: <TeamOutlined /> },
  { label: 'Компоненты', icon: <AppstoreOutlined /> },
];

function App() {
  const [mode, setMode] = useState<ThemeMode>(() => {
    try {
      return window.localStorage.getItem('fox-ui-theme') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });
  const [activeSection, setActiveSection] = useState('Обзор');
  const [query, setQuery] = useState('');
  const [projects, setProjects] = useState(initialProjects);
  const isDark = mode === 'dark';

  const filteredProjects = useMemo(
    () => projects.filter((project) => project.name.toLowerCase().includes(query.toLowerCase())),
    [projects, query],
  );

  const toggleTheme = () => {
    const nextMode = isDark ? 'light' : 'dark';
    setMode(nextMode);
    try {
      window.localStorage.setItem('fox-ui-theme', nextMode);
    } catch {
      // The selected theme still works for this session when storage is unavailable.
    }
  };

  const addProject = () => {
    setProjects((current) => [
      {
        name: `Новый проект ${current.length - initialProjects.length + 1}`,
        description: 'Новый рабочий проект',
        icon: 'Н',
        color: 'blue',
        updated: 'Только что',
        status: 'В работе',
        progress: 0,
        people: ['МС'],
      },
      ...current,
    ]);
  };

  return (
    <ConfigProvider
      theme={{
        algorithm: isDark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
        token: {
          colorPrimary: isDark ? '#f09169' : '#d65e37',
          borderRadius: 10,
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          controlHeight: 40,
        },
      }}
    >
      <div className={`workspace ${isDark ? 'theme-dark' : 'theme-light'}`}>
        <aside className="sidebar">
          <a className="brand" href="#overview" aria-label="Fox UI Kit — на главную">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 40 40" focusable="false">
                <path d="M5 6 16 13 20 11 24 13 35 6 32 26 20 36 8 26Z" fill="currentColor" />
                <path d="m12 19 5 2-5 2Zm16 0-5 2 5 2Zm-11 8 3 2 3-2-3 5Z" fill="#9e3f24" />
              </svg>
            </span>
            <span className="brand-name">
              fox<span>kit</span>
            </span>
          </a>

          <button className="workspace-switcher" type="button">
            <span className="workspace-avatar">F</span>
            <span className="workspace-switcher-copy">
              <span className="eyebrow">Рабочее пространство</span>
              <span className="workspace-title">Fox Design Studio</span>
            </span>
            <span className="switcher-chevron">⌄</span>
          </button>

          <div className="nav-section-label">РАБОЧЕЕ</div>
          <nav className="primary-nav" aria-label="Основная навигация">
            {navigation.map((item) => (
              <button
                className={`nav-item ${activeSection === item.label ? 'is-active' : ''}`}
                key={item.label}
                onClick={() => setActiveSection(item.label)}
                type="button"
              >
                <span className="nav-icon">{item.icon}</span>
                <span>{item.label}</span>
                {item.count && <span className="nav-count">{item.count}</span>}
              </button>
            ))}
          </nav>

          <div className="nav-section-label nav-section-spaced">ВАШИ ПРОСТРАНСТВА</div>
          <nav className="primary-nav" aria-label="Ваши пространства">
            <button
              className="nav-item"
              type="button"
              onClick={() => setActiveSection('Документация')}
            >
              <span className="nav-icon">
                <BookOutlined />
              </span>
              <span>Документация</span>
            </button>
            <button className="nav-item" type="button" onClick={() => setActiveSection('Сниппеты')}>
              <span className="nav-icon">
                <CodeOutlined />
              </span>
              <span>Сниппеты</span>
            </button>
            <button className="nav-item" type="button" onClick={() => setActiveSection('Задачи')}>
              <span className="nav-icon">
                <FileTextOutlined />
              </span>
              <span>Задачи</span>
              <span className="nav-dot" />
            </button>
          </nav>

          <div className="sidebar-bottom">
            <div className="storage-card">
              <div className="storage-heading">
                <span>Хранилище</span>
                <span>68%</span>
              </div>
              <div className="storage-track">
                <span />
              </div>
              <p>6,8 ГБ из 10 ГБ использовано</p>
              <button type="button">
                Управление планом <ArrowUpOutlined />
              </button>
            </div>
            <button className="profile-button" type="button">
              <Avatar className="profile-avatar">МС</Avatar>
              <span className="profile-copy">
                <strong>Мария Соколова</strong>
                <span>Администратор</span>
              </span>
              <MoreOutlined className="profile-more" />
            </button>
          </div>
        </aside>

        <main className="main-panel" id="overview">
          <header className="topbar">
            <div className="breadcrumbs">
              <span>Fox Design Studio</span>
              <span className="breadcrumb-separator">/</span>
              <strong>{activeSection}</strong>
            </div>
            <div className="topbar-actions">
              <Input
                aria-label="Поиск по проектам"
                className="topbar-search"
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Поиск по проектам..."
                prefix={<SearchOutlined />}
                value={query}
              />
              <CButton
                aria-label={isDark ? 'Включить светлую тему' : 'Включить тёмную тему'}
                className="theme-toggle"
                icon={isDark ? <SunOutlined /> : <MoonOutlined />}
                onClick={toggleTheme}
                title={isDark ? 'Светлая тема' : 'Тёмная тема'}
              />
              <Badge dot>
                <CButton
                  className="notification-button"
                  icon={<BellOutlined />}
                  aria-label="Уведомления"
                ></CButton>
              </Badge>
              <Avatar className="topbar-avatar">МС</Avatar>
            </div>
          </header>

          <div className="page-content">
            <section className="welcome-row">
              <div>
                <div className="date-line">
                  <span className="date-indicator" /> ВТОРНИК, 14 МАЯ 2024
                </div>
                <h1>
                  Интерфейсы с <span>лисьим характером.</span>
                </h1>
                <p className="welcome-subtitle">
                  Компоненты, проекты и идеи команды Fox — в одном месте.
                </p>
              </div>
              <CButton
                className="create-button"
                icon={<PlusOutlined />}
                onClick={addProject}
                type="primary"
              >
                Новый проект
              </CButton>
            </section>

            <section className="metrics-grid" aria-label="Сводка">
              <article className="metric-card">
                <div className="metric-topline">
                  <span className="metric-label">Активные проекты</span>
                  <span className="metric-icon metric-icon-fox">
                    <FolderOpenOutlined />
                  </span>
                </div>
                <div className="metric-value">
                  08{' '}
                  <span className="metric-change">
                    <ArrowUpOutlined /> 2
                  </span>
                </div>
                <div className="metric-footnote">по сравнению с прошлым месяцем</div>
                <div className="metric-sparkline sparkline-fox">
                  <span />
                </div>
              </article>
              <article className="metric-card">
                <div className="metric-topline">
                  <span className="metric-label">Задачи выполнены</span>
                  <span className="metric-icon metric-icon-green">
                    <CheckCircleFilled />
                  </span>
                </div>
                <div className="metric-value">
                  24{' '}
                  <span className="metric-change">
                    <ArrowUpOutlined /> 12%
                  </span>
                </div>
                <div className="metric-footnote">отличный темп на этой неделе</div>
                <div className="metric-sparkline sparkline-green">
                  <span />
                </div>
              </article>
              <article className="metric-card">
                <div className="metric-topline">
                  <span className="metric-label">Участники команды</span>
                  <span className="metric-icon metric-icon-blue">
                    <TeamOutlined />
                  </span>
                </div>
                <div className="metric-value">
                  12{' '}
                  <span className="metric-change">
                    <ArrowUpOutlined /> 3
                  </span>
                </div>
                <div className="metric-footnote">3 новых участника за месяц</div>
                <div className="metric-sparkline sparkline-blue">
                  <span />
                </div>
              </article>
              <article className="metric-card metric-card-highlight">
                <div className="metric-topline">
                  <span className="metric-label">Фокус команды</span>
                  <span className="metric-icon metric-icon-yellow">
                    <ThunderboltOutlined />
                  </span>
                </div>
                <div className="metric-value">
                  94<span className="metric-unit">%</span>
                </div>
                <div className="metric-footnote">выше среднего на 8%</div>
                <div className="focus-bars" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
              </article>
            </section>

            <section className="content-grid">
              <article className="panel projects-panel">
                <div className="panel-header">
                  <div>
                    <div className="panel-title-row">
                      <h2>Ваши проекты</h2>
                      <span className="subtle-count">{projects.length}</span>
                    </div>
                    <p>Следите за прогрессом в одном месте</p>
                  </div>
                  <CButton className="text-button" type="text">
                    Все проекты <span>→</span>
                  </CButton>
                </div>
                <div className="project-table">
                  <div className="project-table-head">
                    <span>ПРОЕКТ</span>
                    <span>СТАТУС</span>
                    <span>ПРОГРЕСС</span>
                    <span>КОМАНДА</span>
                    <span />
                  </div>
                  {filteredProjects.length ? (
                    filteredProjects.map((project) => (
                      <div className="project-row" key={project.name}>
                        <div className="project-name-cell">
                          <span className={`project-mark project-mark-${project.color}`}>
                            {project.icon}
                          </span>
                          <span className="project-copy">
                            <strong>{project.name}</strong>
                            <span>
                              {project.description} <i>·</i> {project.updated}
                            </span>
                          </span>
                        </div>
                        <div>
                          <Tag
                            className={`status-tag status-${project.status === 'В работе' ? 'active' : project.status === 'На ревью' ? 'review' : 'complete'}`}
                          >
                            {project.status}
                          </Tag>
                        </div>
                        <div className="progress-cell">
                          <div className="progress-label">
                            <span>{project.progress}%</span>
                          </div>
                          <div className="project-progress">
                            <span style={{ width: `${project.progress}%` }} />
                          </div>
                        </div>
                        <div className="team-stack">
                          {project.people.map((person, index) => (
                            <Avatar
                              className={`team-avatar team-avatar-${index % 4}`}
                              key={person + index}
                            >
                              {person}
                            </Avatar>
                          ))}
                        </div>
                        <button
                          className="row-more"
                          type="button"
                          aria-label={`Действия: ${project.name}`}
                        >
                          <MoreOutlined />
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="empty-projects">Проекты не найдены</div>
                  )}
                </div>
                <div className="projects-footer">
                  <span>
                    <span className="online-dot" /> Все проекты синхронизированы
                  </span>
                  <button type="button" onClick={addProject}>
                    <PlusOutlined /> Добавить проект
                  </button>
                </div>
              </article>

              <aside className="right-column">
                <article className="panel activity-panel">
                  <div className="panel-header compact-header">
                    <div>
                      <h2>Последние события</h2>
                      <p>Что нового в команде</p>
                    </div>
                    <button className="icon-quiet" type="button" aria-label="Другие события">
                      <MoreOutlined />
                    </button>
                  </div>
                  <div className="activity-list">
                    <div className="activity-item">
                      <Avatar className="activity-avatar activity-avatar-fox">АК</Avatar>
                      <div className="activity-copy">
                        <p>
                          <strong>Алексей Ким</strong> обновил <b>Fox UI Kit</b>
                        </p>
                        <span>
                          <ClockCircleOutlined /> 12 минут назад
                        </span>
                      </div>
                    </div>
                    <div className="activity-item">
                      <Avatar className="activity-avatar activity-avatar-orange">ЕК</Avatar>
                      <div className="activity-copy">
                        <p>
                          <strong>Елена Кравцова</strong> оставила комментарий
                        </p>
                        <span>
                          <ClockCircleOutlined /> 48 минут назад
                        </span>
                      </div>
                    </div>
                    <div className="activity-item">
                      <Avatar className="activity-avatar activity-avatar-blue">ДМ</Avatar>
                      <div className="activity-copy">
                        <p>
                          <strong>Дмитрий Морозов</strong> завершил задачу
                        </p>
                        <span>
                          <ClockCircleOutlined /> 2 часа назад
                        </span>
                      </div>
                    </div>
                  </div>
                  <button className="activity-link" type="button">
                    Открыть журнал активности <span>→</span>
                  </button>
                </article>

                <article className="panel component-panel">
                  <div className="component-card-top">
                    <span className="component-icon">
                      <AppstoreOutlined />
                    </span>
                    <span className="component-live">
                      <i /> БИБЛИОТЕКА КОМАНДЫ
                    </span>
                    <button className="icon-quiet" type="button" aria-label="Настройки библиотеки">
                      <SettingOutlined />
                    </button>
                  </div>
                  <h2>
                    Система, которая
                    <br />
                    растёт вместе с вами.
                  </h2>
                  <p>Ваши дизайн-токены и компоненты всегда под рукой.</p>
                  <div className="component-preview">
                    <div className="preview-label">БЫСТРЫЙ ОБРАЗЕЦ</div>
                    <div className="preview-controls">
                      <CButton type="primary" size="small">
                        Кнопка
                      </CButton>
                      <Input size="small" placeholder="Текст..." />
                      <Tag className="preview-tag">Новый</Tag>
                    </div>
                  </div>
                  <button
                    className="component-link"
                    type="button"
                    onClick={() => setActiveSection('Компоненты')}
                  >
                    Открыть библиотеку <span>↗</span>
                  </button>
                  <span className="component-decoration component-decoration-one" />
                  <span className="component-decoration component-decoration-two" />
                </article>
              </aside>
            </section>

            <footer className="page-footer">
              <span>© 2026 Fox UI Kit</span>
              <span className="footer-links">
                <a href="#help">Центр помощи</a>
                <a href="#privacy">Конфиденциальность</a>
                <a href="#status">
                  <i /> Все системы работают
                </a>
              </span>
            </footer>
          </div>
        </main>
      </div>
    </ConfigProvider>
  );
}

export default App;
