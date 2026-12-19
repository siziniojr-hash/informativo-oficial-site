const operations = {
  comunicacao: 'Comunicação ativa', presenca: 'Presença digital',
  midia: 'Mídia paga', marca: 'Ativos da marca',
};

const assets = [
  ['SMS', 'comunicacao', 'Entregas', 18400, 'Cliques', 1270, 'Ativo'],
  ['RCS', 'comunicacao', 'Entregas', 8200, 'Interações', 644, 'Ativo'],
  ['WhatsApp Business', 'comunicacao', 'Entregas', 23100, 'Respostas', 3070, 'Ativo'],
  ['E-mail', 'comunicacao', 'Entregas', 14300, 'Cliques', 920, 'Ativo'],
  ['Push', 'comunicacao', 'Entregas', 6300, 'Aberturas', 483, 'Ativo'],
  ['Voz Ativa', 'comunicacao', 'Chamadas atendidas', 1860, 'Gravações concluídas', 1218, 'Ativo'],
  ['Facebook', 'presenca', 'Alcance', 12300, 'Interações', 810, 'Ativo'],
  ['Instagram', 'presenca', 'Alcance', 19800, 'Interações', 1430, 'Ativo'],
  ['Threads', 'presenca', 'Visualizações', 4200, 'Interações', 326, 'Ativo'],
  ['Perfil da Empresa no Google', 'presenca', 'Visualizações', 7000, 'Ações no perfil', 440, 'Ativo'],
  ['Meta Ads', 'midia', 'Impressões', 48000, 'Cliques', 1640, 'Ativo'],
  ['Google Ads', 'midia', 'Impressões', 36100, 'Cliques', 1350, 'Ativo'],
  ['Site institucional', 'marca', 'Sessões', 5100, 'Solicitações', 95, 'Publicado'],
  ['Identidade visual', 'marca', 'Variações de logo', 3, 'Guias de marca', 1, 'Entregue'],
  ['Materiais publicitários', 'marca', 'Peças aprovadas', 12, 'Em revisão', 2, 'Em andamento'],
  ['E-mail corporativo', 'marca', 'Caixas provisionadas', 18, 'Domínios', 1, 'Ativo'],
];

const operation = document.querySelector('#operacao');
const channel = document.querySelector('#canal');
const period = document.querySelector('#periodo');
const rows = document.querySelector('#linhas');
const summary = document.querySelector('#indicadores');
const detail = document.querySelector('#detalhes-canal');
const format = new Intl.NumberFormat('pt-BR');

function matchingOperation() {
  return assets.map((asset, index) => ({ asset, index }))
    .filter(({ asset }) => operation.value === 'all' || asset[1] === operation.value);
}

function metric(value, asset) {
  const snapshot = asset[1] === 'marca' && asset[0] !== 'Site institucional';
  return format.format(snapshot || period.value === '30' ? value : Math.round(value * .24));
}

function contextualize() {
  const previous = channel.value;
  const available = matchingOperation();
  channel.replaceChildren(new Option('Todos os canais e ativos', 'all'));
  for (const { asset, index } of available) channel.add(new Option(asset[0], String(index)));
  if (available.some(({ index }) => String(index) === previous)) channel.value = previous;
}

function render() {
  const selected = matchingOperation().filter(({ index }) => channel.value === 'all' || channel.value === String(index));
  const operating = selected.filter(({ asset }) => ['Ativo', 'Publicado'].includes(asset[6])).length;
  const groups = new Set(selected.map(({ asset }) => asset[1])).size;
  summary.innerHTML = [[selected.length, 'Canais e ativos'], [operating, 'Ativos ou publicados'], [groups, 'Tipos de operação']]
    .map(([value, label]) => '<div class="metric"><strong>'+value+'</strong><span>'+label+'</span></div>').join('');
  rows.innerHTML = selected.map(({ asset, index }) => {
    const [name, group, primary, value, secondary, complement, status] = asset;
    return '<tr><td><button class="channel-button" type="button" data-channel="'+index+'">'+name+'</button></td><td>'+operations[group]+
      '</td><td>'+metric(value,asset)+' '+primary.toLowerCase()+'</td><td>'+metric(complement,asset)+' '+secondary.toLowerCase()+'</td><td>'+status+'</td></tr>';
  }).join('');
  detail.hidden = true;
}

operation.addEventListener('change', () => {
  contextualize();
  render();
});
channel.addEventListener('change', render);
period.addEventListener('change', render);
rows.addEventListener('click', (event) => {
  const button = event.target.closest('[data-channel]');
  if (!button) return;
  const asset = assets[Number(button.dataset.channel)];
  const [name, group, primary, value, secondary, complement, status] = asset;
  detail.innerHTML = '<h3>'+name+'</h3><p>'+operations[group]+' · '+status+'</p><p>'+primary+' — '+metric(value,asset)+
    ' · '+secondary+' — '+metric(complement,asset)+'</p><p>Indicadores ilustrativos. Os status de configuração dos ativos são apresentados como uma fotografia da operação.</p>';
  detail.hidden = false;
  detail.setAttribute('tabindex','-1');
  detail.focus();
});
contextualize();
render();
