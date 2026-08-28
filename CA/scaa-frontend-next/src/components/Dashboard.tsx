'use client';

import { useMemo, useState } from 'react';
import { Bar, Line } from 'react-chartjs-2';
import {
  CButton,
  CButtonGroup,
  CCard,
  CCardBody,
  CCardFooter,
  CCardHeader,
  CCol,
  CProgress,
  CProgressBar,
  CRow,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from '@coreui/react';
import '@/lib/chart-setup';

const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July'];

const sparklineOptions = (min: number, max: number) => ({
  maintainAspectRatio: false,
  plugins: { legend: { display: false }, tooltip: { enabled: false } },
  scales: {
    x: { display: false },
    y: { display: false, min: min - 5, max: max + 5 },
  },
  elements: {
    line: { borderWidth: 1, tension: 0.2 },
    point: { radius: 0, hitRadius: 10, hoverRadius: 4 },
  },
});

const barSparklineOptions = {
  maintainAspectRatio: false,
  plugins: { legend: { display: false }, tooltip: { enabled: false } },
  scales: { x: { display: false }, y: { display: false } },
};

function random(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

const users = [
  { name: 'Yiorgos Avraamu', status: 'success', tag: 'New', country: '🇺🇸', pct: 50, bar: 'success', payment: 'Mastercard', last: '10 seg atrás' },
  { name: 'Avram Tarasios', status: 'danger', tag: 'Recorrente', country: '🇧🇷', pct: 10, bar: 'info', payment: 'Visa', last: '5 minutos atrás' },
  { name: 'Quintin Ed', status: 'warning', tag: 'New', country: '🇮🇳', pct: 74, bar: 'warning', payment: 'Stripe', last: '1 hora atrás' },
  { name: 'Enéas Kwadwo', status: 'secondary', tag: 'New', country: '🇫🇷', pct: 98, bar: 'danger', payment: 'PayPal', last: 'Mês passado' },
  { name: 'Agapetus Tadeáš', status: 'success', tag: 'New', country: '🇪🇸', pct: 22, bar: 'info', payment: 'Google Wallet', last: 'Semana passada' },
  { name: 'Friderik Dávid', status: 'danger', tag: 'New', country: '🇵🇱', pct: 43, bar: 'success', payment: 'Amex', last: 'Ontem' },
];

const weekdays = [
  { day: 'Segunda', info: 34, danger: 78 },
  { day: 'Terça', info: 56, danger: 94 },
  { day: 'Quarta', info: 12, danger: 67 },
  { day: 'Quinta', info: 43, danger: 91 },
  { day: 'Sexta', info: 22, danger: 73 },
  { day: 'Sábado', info: 53, danger: 82 },
  { day: 'Domingo', info: 9, danger: 69 },
];

export function Dashboard() {
  const [period, setPeriod] = useState<'Dia' | 'Mês' | 'Ano'>('Mês');

  const mainChart = useMemo(() => {
    const points = 27;
    const current: number[] = [];
    const previous: number[] = [];
    const bep: number[] = [];
    for (let i = 0; i <= points; i++) {
      current.push(random(50, 200));
      previous.push(random(80, 100));
      bep.push(65);
    }
    return { current, previous, bep };
  }, []);

  return (
    <div className="d-flex flex-column gap-4">
      <CRow className="g-3">
        <CCol sm={6} lg={3}>
          <CCard className="text-white bg-info">
            <CCardBody className="pb-0">
              <div className="text-value">9.823</div>
              <div>Membros online</div>
              <div style={{ height: 70 }} className="mt-3 mx-3">
                <Line
                  data={{
                    labels: months,
                    datasets: [
                      {
                        data: [65, 59, 84, 84, 51, 55, 40],
                        borderColor: 'rgba(255,255,255,.55)',
                        backgroundColor: 'transparent',
                      },
                    ],
                  }}
                  options={sparklineOptions(40, 84)}
                />
              </div>
            </CCardBody>
          </CCard>
        </CCol>
        <CCol sm={6} lg={3}>
          <CCard className="text-white bg-primary">
            <CCardBody className="pb-0">
              <div className="text-value">9.823</div>
              <div>Membros online</div>
              <div style={{ height: 70 }} className="mt-3 mx-3">
                <Line
                  data={{
                    labels: months,
                    datasets: [
                      {
                        data: [1, 18, 9, 17, 34, 22, 11],
                        borderColor: 'rgba(255,255,255,.55)',
                        backgroundColor: 'transparent',
                      },
                    ],
                  }}
                  options={sparklineOptions(1, 34)}
                />
              </div>
            </CCardBody>
          </CCard>
        </CCol>
        <CCol sm={6} lg={3}>
          <CCard className="text-white bg-warning">
            <CCardBody className="pb-0">
              <div className="text-value">9.823</div>
              <div>Membros online</div>
              <div style={{ height: 70 }} className="mt-3">
                <Line
                  data={{
                    labels: months,
                    datasets: [
                      {
                        data: [78, 81, 80, 45, 34, 12, 40],
                        borderColor: 'rgba(255,255,255,.55)',
                        backgroundColor: 'rgba(255,255,255,.2)',
                        fill: true,
                      },
                    ],
                  }}
                  options={{
                    ...sparklineOptions(0, 100),
                    scales: { x: { display: false }, y: { display: false } },
                  }}
                />
              </div>
            </CCardBody>
          </CCard>
        </CCol>
        <CCol sm={6} lg={3}>
          <CCard className="text-white bg-danger">
            <CCardBody className="pb-0">
              <div className="text-value">9.823</div>
              <div>Membros online</div>
              <div style={{ height: 70 }} className="mt-3 mx-3">
                <Bar
                  data={{
                    labels: Array.from({ length: 16 }, (_, i) => String(i + 1)),
                    datasets: [
                      {
                        data: [78, 81, 80, 45, 34, 12, 40, 78, 81, 80, 45, 34, 12, 40, 12, 40],
                        backgroundColor: 'rgba(255,255,255,.3)',
                      },
                    ],
                  }}
                  options={barSparklineOptions}
                />
              </div>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      <CCard>
        <CCardBody>
          <CRow>
            <CCol sm={5}>
              <h4 className="card-title mb-0">Tráfego</h4>
              <div className="small text-body-secondary">
                {new Date().toLocaleDateString('pt-PT', { month: 'long', year: 'numeric' })}
              </div>
            </CCol>
            <CCol sm={7} className="d-none d-md-block text-end">
              <CButtonGroup role="group">
                {(['Dia', 'Mês', 'Ano'] as const).map((p) => (
                  <CButton
                    key={p}
                    color="outline-secondary"
                    active={period === p}
                    onClick={() => setPeriod(p)}
                  >
                    {p}
                  </CButton>
                ))}
              </CButtonGroup>
            </CCol>
          </CRow>
          <div style={{ height: 300, marginTop: 40 }}>
            <Line
              data={{
                labels: months.concat(months).slice(0, 28),
                datasets: [
                  {
                    label: 'Atual',
                    data: mainChart.current,
                    borderColor: '#39f',
                    backgroundColor: 'rgba(51,153,255,.1)',
                    fill: true,
                  },
                  {
                    label: 'Anterior',
                    data: mainChart.previous,
                    borderColor: '#2eb85c',
                    backgroundColor: 'transparent',
                  },
                  {
                    label: 'Ponto de equilíbrio',
                    data: mainChart.bep,
                    borderColor: '#e55353',
                    backgroundColor: 'transparent',
                    borderDash: [8, 5],
                    borderWidth: 1,
                  },
                ],
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                  x: { grid: { display: false } },
                  y: { beginAtZero: true, max: 250 },
                },
                elements: { point: { radius: 0, hoverRadius: 4 }, line: { borderWidth: 2 } },
              }}
            />
          </div>
        </CCardBody>
        <CCardFooter>
          <CRow className="text-center">
            {[
              { label: 'Visitas', value: '29.703 Utilizadores (40%)', pct: 40, color: 'success' },
              { label: 'Únicos', value: '24.093 Utilizadores (20%)', pct: 20, color: 'info' },
              { label: 'Páginas vistas', value: '78.706 Visualizações (60%)', pct: 60, color: 'warning' },
              { label: 'Novos utilizadores', value: '22.123 Utilizadores (80%)', pct: 80, color: 'danger' },
              { label: 'Taxa de rejeição', value: '40.15%', pct: 40, color: 'secondary' },
            ].map((stat) => (
              <CCol sm={12} md key={stat.label} className="mb-sm-2 mb-0">
                <div className="text-body-secondary">{stat.label}</div>
                <strong>{stat.value}</strong>
                <CProgress thin className="mt-2">
                  <CProgressBar color={stat.color} value={stat.pct} />
                </CProgress>
              </CCol>
            ))}
          </CRow>
        </CCardFooter>
      </CCard>

      <CRow className="g-3">
        {[
          { name: 'Facebook', color: '#3b5998', a: '89k', aLabel: 'amigos', b: '459', bLabel: 'publicações' },
          { name: 'Twitter', color: '#00aced', a: '973k', aLabel: 'seguidores', b: '1.792', bLabel: 'tweets' },
          { name: 'LinkedIn', color: '#4875b4', a: '500+', aLabel: 'contactos', b: '292', bLabel: 'publicações' },
          { name: 'Google+', color: '#d34836', a: '894', aLabel: 'seguidores', b: '92', bLabel: 'círculos' },
        ].map((brand) => (
          <CCol sm={6} lg={3} key={brand.name}>
            <CCard className="text-white" style={{ backgroundColor: brand.color }}>
              <CCardBody>
                <div style={{ height: 60 }}>
                  <Line
                    data={{
                      labels: months,
                      datasets: [
                        {
                          data: [65, 59, 84, 84, 51, 55, 40].map(() => random(10, 90)),
                          borderColor: 'rgba(255,255,255,.55)',
                          backgroundColor: 'rgba(255,255,255,.1)',
                          fill: true,
                        },
                      ],
                    }}
                    options={sparklineOptions(0, 100)}
                  />
                </div>
                <div className="d-flex justify-content-between mt-2">
                  <div>
                    <div className="fs-5 fw-semibold">{brand.a}</div>
                    <div className="text-uppercase small">{brand.aLabel}</div>
                  </div>
                  <div className="text-end">
                    <div className="fs-5 fw-semibold">{brand.b}</div>
                    <div className="text-uppercase small">{brand.bLabel}</div>
                  </div>
                </div>
              </CCardBody>
            </CCard>
          </CCol>
        ))}
      </CRow>

      <CCard>
        <CCardHeader>Tráfego &amp; Vendas</CCardHeader>
        <CCardBody>
          <CRow>
            <CCol sm={6}>
              <CRow className="mb-3">
                <CCol sm={6}>
                  <small className="text-body-secondary">Novos Clientes</small>
                  <div className="h4">9.123</div>
                </CCol>
                <CCol sm={6}>
                  <small className="text-body-secondary">Clientes Recorrentes</small>
                  <div className="h4">22.643</div>
                </CCol>
              </CRow>
              <hr className="mt-0" />
              {weekdays.map((w) => (
                <div className="mb-3" key={w.day}>
                  <small>{w.day}</small>
                  <CProgress thin className="mt-1 mb-1">
                    <CProgressBar color="info" value={w.info} />
                  </CProgress>
                  <CProgress thin>
                    <CProgressBar color="danger" value={w.danger} />
                  </CProgress>
                </div>
              ))}
            </CCol>
            <CCol sm={6}>
              <CRow className="mb-3">
                <CCol sm={6}>
                  <small className="text-body-secondary">Páginas vistas</small>
                  <div className="h4">78.623</div>
                </CCol>
                <CCol sm={6}>
                  <small className="text-body-secondary">Orgânico</small>
                  <div className="h4">49.123</div>
                </CCol>
              </CRow>
              <hr className="mt-0" />
              {[
                { label: 'Homem', pct: 43, color: 'warning' },
                { label: 'Mulher', pct: 37, color: 'warning' },
                { label: 'Pesquisa Orgânica', pct: 56, color: 'success', extra: '191.235 (56%)' },
                { label: 'Facebook', pct: 15, color: 'success', extra: '51.223 (15%)' },
                { label: 'Twitter', pct: 11, color: 'success', extra: '37.564 (11%)' },
                { label: 'LinkedIn', pct: 8, color: 'success', extra: '27.319 (8%)' },
              ].map((item) => (
                <div className="mb-2" key={item.label}>
                  <div className="d-flex justify-content-between">
                    <span>{item.label}</span>
                    <span className="fw-semibold">{item.extra ?? `${item.pct}%`}</span>
                  </div>
                  <CProgress thin>
                    <CProgressBar color={item.color} value={item.pct} />
                  </CProgress>
                </div>
              ))}
            </CCol>
          </CRow>

          <CTable hover responsive className="mt-4 mb-0">
            <CTableHead>
              <CTableRow>
                <CTableHeaderCell></CTableHeaderCell>
                <CTableHeaderCell>Utilizador</CTableHeaderCell>
                <CTableHeaderCell className="text-center">País</CTableHeaderCell>
                <CTableHeaderCell>Utilização</CTableHeaderCell>
                <CTableHeaderCell className="text-center">Pagamento</CTableHeaderCell>
                <CTableHeaderCell>Atividade</CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            <CTableBody>
              {users.map((u) => (
                <CTableRow key={u.name}>
                  <CTableDataCell className="text-center fs-4">👤</CTableDataCell>
                  <CTableDataCell>
                    <div>{u.name}</div>
                    <div className="small text-body-secondary">{u.tag} · Registado: Jan 1, 2015</div>
                  </CTableDataCell>
                  <CTableDataCell className="text-center fs-4">{u.country}</CTableDataCell>
                  <CTableDataCell>
                    <div className="d-flex justify-content-between">
                      <strong>{u.pct}%</strong>
                    </div>
                    <CProgress thin>
                      <CProgressBar color={u.bar} value={u.pct} />
                    </CProgress>
                  </CTableDataCell>
                  <CTableDataCell className="text-center small">{u.payment}</CTableDataCell>
                  <CTableDataCell>
                    <div className="small text-body-secondary">Último acesso</div>
                    <strong>{u.last}</strong>
                  </CTableDataCell>
                </CTableRow>
              ))}
            </CTableBody>
          </CTable>
        </CCardBody>
      </CCard>
    </div>
  );
}
