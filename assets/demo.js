// ReMoDose live demo. Recommendations simplified from CPIC guidelines (cpicpgx.org). Not for clinical use.
(function () {
  var OK = 'ok', WARN = 'warn', ALERT = 'alert';

  var DRUGS = {
    capecitabine: {
      label: 'Capecitabine', gene: 'DPYD', rx: 'capecitabine 1,250 mg/m² × 2 / day',
      patient: 'Marie L., 58 · colon cancer', src: 'CPIC guideline · DPYD / fluoropyrimidines',
      options: [
        { id: 'nm', label: 'Normal', geno: 'DPYD wild type (activity score 2)', level: OK,
          title: 'No pharmacogenetic issue', text: 'DPYD normal metabolizer. The enzyme clears the drug normally.',
          sugg: '1,250 mg/m² × 2', btn: 'Confirm prescription',
          explain: '<b>Most patients</b> clear 5-FU normally, so the standard dose is right for them.' },
        { id: 'im', label: 'Intermediate', geno: 'c.1905+1G>A heterozygous (AS 1)', level: ALERT,
          title: 'High risk of severe toxicity', text: 'DPYD intermediate metabolizer. Reduce the starting dose by 50%, then adjust to tolerance.',
          sugg: '625 mg/m² × 2', btn: 'Apply suggested dose',
          explain: '<b>This is Marie.</b> With half the enzyme activity, the standard dose builds up to a toxic level. A 50% starting dose avoids it.' },
        { id: 'pm', label: 'Poor', geno: 'c.1905+1G>A homozygous (AS 0)', level: ALERT,
          title: 'Contraindicated', text: 'DPYD poor metabolizer. The drug cannot be cleared. Avoid fluoropyrimidines and choose another regimen.',
          sugg: 'Avoid · alternative regimen', btn: 'Choose alternative',
          explain: '<b>No functional enzyme.</b> Even a reduced dose can be life-threatening.' },
        { id: 'rare', label: 'Rare variant', rare: true, geno: 'Rare DPYD missense variant (illustrative)', level: ALERT,
          title: 'Predicted loss of function', text: 'Not on any standard panel. Structure modeling predicts the variant destabilises the enzyme: treat as intermediate metabolizer, start at 50% of the dose.',
          sugg: '625 mg/m² × 2', btn: 'Apply suggested dose',
          explain: '<b>Our difference.</b> The panel has never seen this variant. Our model predicts what it does to the enzyme, so the doctor still gets a safe dose.',
          std: { level: OK, title: 'No known variant detected', text: 'The panel only checks a list of known variants. This one is not on the list, so the result reads “normal”.',
                 sugg: '1,250 mg/m² × 2', btn: 'Confirm prescription',
                 explain: '<b>False reassurance.</b> The standard dose is given, and the patient is exposed to the same toxicity as Marie. Switch to “ReMoDose” to compare.' } }
      ]
    },
    clopidogrel: {
      label: 'Clopidogrel', gene: 'CYP2C19', rx: 'clopidogrel 75 mg / day',
      patient: 'Mr D., 64 · after stent', src: 'CPIC guideline · CYP2C19 / clopidogrel',
      options: [
        { id: 'nm', label: 'Normal', geno: '*1/*1', level: OK, title: 'No pharmacogenetic issue',
          text: 'CYP2C19 normal metabolizer. Clopidogrel is activated normally.', sugg: '75 mg / day', btn: 'Confirm prescription',
          explain: 'Clopidogrel is a <b>prodrug</b>: CYP2C19 turns it into its active form. Here the enzyme works normally.' },
        { id: 'rm', label: 'Rapid', geno: '*1/*17', level: OK, title: 'No pharmacogenetic issue',
          text: 'CYP2C19 rapid metabolizer. Standard dose.', sugg: '75 mg / day', btn: 'Confirm prescription',
          explain: 'Faster activation is not a problem for clopidogrel: standard therapy.' },
        { id: 'im', label: 'Intermediate', geno: '*1/*2', level: ALERT, title: 'Reduced efficacy',
          text: 'CYP2C19 intermediate metabolizer: less active drug is produced. Avoid standard-dose clopidogrel after a stent.',
          sugg: 'prasugrel or ticagrelor', btn: 'Switch prescription',
          explain: 'Less activation means <b>less protection against a new clot</b>, right when the risk is highest.' },
        { id: 'pm', label: 'Poor', geno: '*2/*2', level: ALERT, title: 'Clopidogrel barely works',
          text: 'CYP2C19 poor metabolizer. This patient barely activates the drug.',
          sugg: 'prasugrel or ticagrelor', btn: 'Switch prescription',
          explain: '<b>This is Mr D.</b> He would leave the hospital thinking he is protected, and he isn’t. One click, and the risk is gone.' }
      ]
    },
    codeine: {
      label: 'Codeine', gene: 'CYP2D6', rx: 'codeine 30 mg, up to 4 × / day',
      patient: 'Ms K., 34 · post-operative pain', src: 'CPIC guideline · CYP2D6 / opioids',
      options: [
        { id: 'nm', label: 'Normal', geno: '*1/*1', level: OK, title: 'No pharmacogenetic issue',
          text: 'CYP2D6 normal metabolizer. Codeine is converted to morphine normally.', sugg: 'Label dose', btn: 'Confirm prescription',
          explain: 'Codeine works only after CYP2D6 converts it into <b>morphine</b>.' },
        { id: 'im', label: 'Intermediate', geno: '*1/*41', level: WARN, title: 'Possibly weaker pain relief',
          text: 'CYP2D6 intermediate metabolizer. Use the label dose; if pain is not controlled, switch to a non-opioid or an opioid other than tramadol.',
          sugg: 'Label dose · monitor', btn: 'Confirm with monitoring',
          explain: 'Less conversion to morphine can mean <b>less pain relief</b>.' },
        { id: 'pm', label: 'Poor', geno: '*4/*4', level: ALERT, title: 'Lack of efficacy',
          text: 'CYP2D6 poor metabolizer. Codeine is barely converted to morphine. Avoid codeine; use a non-opioid or an opioid not activated by CYP2D6.',
          sugg: 'Avoid codeine', btn: 'Choose alternative',
          explain: 'The patient would take the drug and <b>get almost no pain relief</b>.' },
        { id: 'um', label: 'Ultrarapid', geno: '*1/*1xN (gene duplication)', level: ALERT, title: 'Risk of morphine toxicity',
          text: 'CYP2D6 ultrarapid metabolizer. Codeine is converted to morphine too fast. Avoid codeine and tramadol.',
          sugg: 'Avoid codeine', btn: 'Choose alternative',
          explain: 'Too much morphine, too fast: a risk of <b>life-threatening breathing problems</b>.' }
      ]
    },
    escitalopram: {
      label: 'Escitalopram', gene: 'CYP2C19', rx: 'escitalopram 10 mg / day',
      patient: 'Mr B., 41 · depression', src: 'CPIC guideline · CYP2C19 / SSRIs',
      options: [
        { id: 'nm', label: 'Normal', geno: '*1/*1', level: OK, title: 'No pharmacogenetic issue',
          text: 'CYP2C19 normal metabolizer. Standard starting dose.', sugg: '10 mg / day', btn: 'Confirm prescription',
          explain: 'Standard exposure: start with the usual dose.' },
        { id: 'im', label: 'Intermediate', geno: '*1/*2', level: WARN, title: 'Titrate slowly',
          text: 'CYP2C19 intermediate metabolizer. Standard starting dose, with slower titration and a lower maintenance dose if needed.',
          sugg: '10 mg / day · slow titration', btn: 'Confirm with note',
          explain: 'Slightly higher drug levels: <b>go slower</b> to limit side effects.' },
        { id: 'pm', label: 'Poor', geno: '*2/*2', level: ALERT, title: 'Higher drug levels',
          text: 'CYP2C19 poor metabolizer. Higher exposure and side-effect risk. Start at 50% of the usual dose, or choose an alternative.',
          sugg: '5 mg / day', btn: 'Apply suggested dose',
          explain: 'The drug is cleared slowly. A lower dose avoids side effects that make patients <b>stop treatment</b>.' },
        { id: 'um', label: 'Ultrarapid', geno: '*17/*17', level: WARN, title: 'Drug cleared too fast',
          text: 'CYP2C19 ultrarapid metabolizer. Lower drug levels and a risk of non-response. Consider an antidepressant not mainly cleared by CYP2C19.',
          sugg: 'Consider an alternative', btn: 'Review options',
          explain: 'Instead of <b>months of trial and error</b>, start with a drug that has a better chance of working.' }
      ]
    },
    azathioprine: {
      label: 'Azathioprine', gene: 'TPMT', rx: 'azathioprine 2–3 mg/kg / day',
      patient: 'Ms R., 27 · Crohn’s disease', src: 'CPIC guideline · TPMT / thiopurines',
      options: [
        { id: 'nm', label: 'Normal', geno: '*1/*1', level: OK, title: 'No pharmacogenetic issue',
          text: 'TPMT normal metabolizer. Standard dose.', sugg: '2–3 mg/kg / day', btn: 'Confirm prescription',
          explain: 'TPMT inactivates the drug normally.' },
        { id: 'im', label: 'Intermediate', geno: '*1/*3A', level: ALERT, title: 'Risk of bone-marrow toxicity',
          text: 'TPMT intermediate metabolizer. Start at 30–80% of the normal dose and adjust to blood counts.',
          sugg: '30–80% of normal dose', btn: 'Apply suggested dose',
          explain: 'Active drug accumulates and can <b>suppress blood-cell production</b>.' },
        { id: 'pm', label: 'Poor', geno: '*3A/*3A', level: ALERT, title: 'Severe toxicity risk',
          text: 'TPMT poor metabolizer. For a non-cancer condition, choose an alternative immunosuppressant.',
          sugg: 'Use an alternative', btn: 'Choose alternative',
          explain: 'Without TPMT, a standard dose can be <b>life-threatening</b>.' }
      ]
    },
    abacavir: {
      label: 'Abacavir', gene: 'HLA-B', rx: 'abacavir 600 mg / day',
      patient: 'Mr T., 45 · HIV', src: 'CPIC guideline · HLA-B / abacavir',
      options: [
        { id: 'neg', label: '*57:01 negative', geno: 'HLA-B*57:01 not present', level: OK, title: 'No pharmacogenetic issue',
          text: 'HLA-B*57:01 negative. Abacavir can be used.', sugg: '600 mg / day', btn: 'Confirm prescription',
          explain: 'Here the gene matters for the <b>immune system</b>, not for metabolism.' },
        { id: 'pos', label: '*57:01 carrier', geno: 'HLA-B*57:01 present', level: ALERT, title: 'Contraindicated',
          text: 'HLA-B*57:01 carrier. High risk of a severe hypersensitivity reaction. Do not prescribe abacavir.',
          sugg: 'Do not use abacavir', btn: 'Choose alternative',
          explain: 'One allele predicts a <b>severe allergic-type reaction</b>. The test prevents it entirely.' }
      ]
    }
  };

  var drugSeg = document.getElementById('drug-seg');
  var genoSeg = document.getElementById('geno-seg');
  var rareBox = document.getElementById('rare-box');
  var tStd = document.getElementById('t-std'), tUs = document.getElementById('t-us');
  var $ = function (id) { return document.getElementById(id); };
  var state = { drug: 'capecitabine', opt: 'im', view: 'us' };

  function radio(name, value, label, checked, extraClass) {
    var l = document.createElement('label');
    var i = document.createElement('input');
    i.type = 'radio'; i.name = name; i.value = value; i.checked = checked;
    if (extraClass) i.className = extraClass;
    var s = document.createElement('span'); s.textContent = label;
    l.appendChild(i); l.appendChild(s);
    return l;
  }

  Object.keys(DRUGS).forEach(function (k) {
    drugSeg.appendChild(radio('drug', k, DRUGS[k].label, k === state.drug));
  });

  function buildGeno() {
    var d = DRUGS[state.drug];
    genoSeg.innerHTML = '';
    $('gene-name').textContent = d.gene;
    if (!d.options.some(function (o) { return o.id === state.opt; })) state.opt = d.options[d.options.length > 2 ? 2 : 1].id;
    d.options.forEach(function (o) {
      genoSeg.appendChild(radio('geno', o.id, o.label, o.id === state.opt, o.rare ? 'rare' : ''));
    });
  }

  function render() {
    var d = DRUGS[state.drug];
    var o = d.options.filter(function (x) { return x.id === state.opt; })[0];
    rareBox.hidden = !o.rare;
    var r = (o.rare && state.view === 'std') ? Object.assign({}, o, o.std) : o;
    tStd.setAttribute('aria-pressed', state.view === 'std');
    tUs.setAttribute('aria-pressed', state.view === 'us');

    $('o-patient').textContent = d.patient;
    $('o-geno').textContent = d.gene + ' · ' + ((o.rare && state.view === 'std') ? 'panel: no known variant' : o.geno);
    $('o-rx').textContent = d.rx;
    var a = $('o-alert');
    a.className = 'alert' + (r.level === OK ? ' ok' : r.level === WARN ? ' warn' : '');
    $('o-pulse').style.display = r.level === ALERT ? '' : 'none';
    $('o-title').textContent = (r.level === OK ? '✓ ' : '') + (r.level === OK ? r.title : 'ReMoDose alert: ' + r.title.charAt(0).toLowerCase() + r.title.slice(1));
    if (o.rare && state.view === 'std') $('o-title').textContent = '✓ Standard panel: ' + r.title.toLowerCase();
    $('o-text').textContent = r.text;
    $('o-sugg-label').textContent = r.level === OK ? 'Dose' : 'Suggested';
    $('o-sugg').textContent = r.sugg;
    $('o-btn').textContent = r.btn;
    $('o-src').textContent = 'Source: ' + d.src;
    $('o-explain').innerHTML = r.explain;
  }

  drugSeg.addEventListener('change', function (e) { state.drug = e.target.value; state.view = 'us'; buildGeno(); render(); });
  genoSeg.addEventListener('change', function (e) { state.opt = e.target.value; state.view = e.target.value === 'rare' ? 'std' : 'us'; render(); });
  tStd.addEventListener('click', function () { state.view = 'std'; render(); });
  tUs.addEventListener('click', function () { state.view = 'us'; render(); });

  buildGeno();
  render();
})();
