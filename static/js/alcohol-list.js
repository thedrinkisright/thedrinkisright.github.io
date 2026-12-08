(function () {
  var PLANNING = {
    drinkOz: 9,
    ozPer750: 25.36,
    ozPerLiter: 33.81,
    defaultBufferPct: 10,
    glassesPerWine: 5,
    glassesPerChampagne: 6,
    beersPerCase: 24,
    intensity: {
      light: { rate: 0.5, label: 'Light' },
      moderate: { rate: 1, label: 'Moderate' },
      heavy: { rate: 1.5, label: 'Heavy' }
    }
  };
  var OZ_PER_BOTTLE = PLANNING.ozPer750;
  var OZ_PER_LITER = PLANNING.ozPerLiter;
  var GROUPS = [
    { id: 'vodka', label: 'Vodka' },
    { id: 'gin', label: 'Gin' },
    { id: 'rum', label: 'Rum' },
    { id: 'tequila', label: 'Tequila' },
    { id: 'whiskey', label: 'Whiskey' },
    { id: 'other', label: 'Other' }
  ];
  var RECIPES = {
    'espresso-martini': {
      name: 'Espresso Martini', group: 'vodka', shaken: true,
      ingredients: [
        { name: 'Vodka', oz: 2, kind: 'alcohol' },
        { name: 'Coffee liqueur', oz: 1, kind: 'alcohol' },
        { name: 'Espresso', oz: 1, kind: 'mixer' }
      ],
      garnish: 'Coffee beans'
    },
    martini: {
      name: 'Martini', group: 'vodka', shaken: false,
      ingredients: [
        { name: 'Vodka', oz: 2.5, kind: 'alcohol' },
        { name: 'Dry vermouth', oz: 0.5, kind: 'alcohol' }
      ],
      garnish: 'Olive or lemon twist'
    },
    cosmopolitan: {
      name: 'Cosmopolitan', group: 'vodka', shaken: true,
      ingredients: [
        { name: 'Vodka', oz: 2, kind: 'alcohol' },
        { name: 'Orange liqueur', oz: 1, kind: 'alcohol' },
        { name: 'Cranberry juice', oz: 0.5, kind: 'mixer' },
        { name: 'Lime juice', oz: 0.5, kind: 'mixer' }
      ],
      garnish: 'Lime'
    },
    'moscow-mule': {
      name: 'Moscow Mule', group: 'vodka', shaken: false,
      ingredients: [
        { name: 'Vodka', oz: 2, kind: 'alcohol' },
        { name: 'Ginger beer', oz: 4, kind: 'mixer' },
        { name: 'Lime juice', oz: 0.5, kind: 'mixer' }
      ],
      garnish: 'Lime, mint'
    },
    'lemon-drop': {
      name: 'Lemon Drop', group: 'vodka', shaken: true,
      ingredients: [
        { name: 'Vodka', oz: 2, kind: 'alcohol' },
        { name: 'Orange liqueur', oz: 0.75, kind: 'alcohol' },
        { name: 'Lemon juice', oz: 1, kind: 'mixer' }
      ],
      garnish: 'Sugar, lemon'
    },
    'french-martini': {
      name: 'French Martini', group: 'vodka', shaken: true,
      ingredients: [
        { name: 'Vodka', oz: 2, kind: 'alcohol' },
        { name: 'Raspberry liqueur', oz: 1, kind: 'alcohol' },
        { name: 'Pineapple juice', oz: 1, kind: 'mixer' }
      ],
      garnish: 'Raspberry'
    },
    'gin-tonic': {
      name: 'Gin & Tonic', group: 'gin', shaken: false,
      ingredients: [
        { name: 'Gin', oz: 2, kind: 'alcohol' },
        { name: 'Tonic', oz: 4, kind: 'mixer' }
      ],
      garnish: 'Lime'
    },
    negroni: {
      name: 'Negroni', group: 'gin', shaken: false,
      ingredients: [
        { name: 'Gin', oz: 1, kind: 'alcohol' },
        { name: 'Campari', oz: 1, kind: 'alcohol' },
        { name: 'Sweet vermouth', oz: 1, kind: 'alcohol' }
      ],
      garnish: 'Orange'
    },
    gimlet: {
      name: 'Gimlet', group: 'gin', shaken: true,
      ingredients: [
        { name: 'Gin', oz: 2, kind: 'alcohol' },
        { name: 'Lime juice', oz: 1, kind: 'mixer' }
      ],
      garnish: 'Lime'
    },
    'french-75': {
      name: 'French 75', group: 'gin', shaken: true,
      ingredients: [
        { name: 'Gin', oz: 1, kind: 'alcohol' },
        { name: 'Prosecco', oz: 3, kind: 'alcohol' },
        { name: 'Lemon juice', oz: 0.5, kind: 'mixer' },
        { name: 'Simple syrup', oz: 0.5, kind: 'mixer' }
      ],
      garnish: 'Lemon'
    },
    'tom-collins': {
      name: 'Tom Collins', group: 'gin', shaken: false,
      ingredients: [
        { name: 'Gin', oz: 2, kind: 'alcohol' },
        { name: 'Lemon juice', oz: 1, kind: 'mixer' },
        { name: 'Simple syrup', oz: 0.75, kind: 'mixer' },
        { name: 'Club soda', oz: 3, kind: 'mixer' }
      ],
      garnish: 'Lemon, cherry'
    },
    'bees-knees': {
      name: "Bee's Knees", group: 'gin', shaken: true,
      ingredients: [
        { name: 'Gin', oz: 2, kind: 'alcohol' },
        { name: 'Lemon juice', oz: 0.75, kind: 'mixer' },
        { name: 'Honey syrup', oz: 0.75, kind: 'mixer' }
      ],
      garnish: 'Lemon'
    },
    aviation: {
      name: 'Aviation', group: 'gin', shaken: true,
      ingredients: [
        { name: 'Gin', oz: 2, kind: 'alcohol' },
        { name: 'Maraschino liqueur', oz: 0.5, kind: 'alcohol' },
        { name: 'Crème de violette', oz: 0.25, kind: 'alcohol' },
        { name: 'Lemon juice', oz: 0.75, kind: 'mixer' }
      ],
      garnish: 'Cherry'
    },
    'last-word': {
      name: 'Last Word', group: 'gin', shaken: true,
      ingredients: [
        { name: 'Gin', oz: 0.75, kind: 'alcohol' },
        { name: 'Green Chartreuse', oz: 0.75, kind: 'alcohol' },
        { name: 'Maraschino liqueur', oz: 0.75, kind: 'alcohol' },
        { name: 'Lime juice', oz: 0.75, kind: 'mixer' }
      ],
      garnish: 'Cherry'
    },
    mojito: {
      name: 'Mojito', group: 'rum', shaken: true,
      ingredients: [
        { name: 'Rum', oz: 2, kind: 'alcohol' },
        { name: 'Lime juice', oz: 1, kind: 'mixer' },
        { name: 'Simple syrup', oz: 0.75, kind: 'mixer' },
        { name: 'Club soda', oz: 2, kind: 'mixer' }
      ],
      garnish: 'Mint'
    },
    daiquiri: {
      name: 'Daiquiri', group: 'rum', shaken: true,
      ingredients: [
        { name: 'Rum', oz: 2, kind: 'alcohol' },
        { name: 'Lime juice', oz: 1, kind: 'mixer' },
        { name: 'Simple syrup', oz: 0.75, kind: 'mixer' }
      ],
      garnish: 'Lime'
    },
    'dark-n-stormy': {
      name: "Dark 'n' Stormy", group: 'rum', shaken: false,
      ingredients: [
        { name: 'Rum', oz: 2, kind: 'alcohol' },
        { name: 'Ginger beer', oz: 4, kind: 'mixer' },
        { name: 'Lime juice', oz: 0.5, kind: 'mixer' }
      ],
      garnish: 'Lime'
    },
    'pina-colada': {
      name: 'Piña Colada', group: 'rum', shaken: true,
      ingredients: [
        { name: 'Rum', oz: 2, kind: 'alcohol' },
        { name: 'Pineapple juice', oz: 2, kind: 'mixer' },
        { name: 'Coconut cream', oz: 2, kind: 'mixer' }
      ],
      garnish: 'Pineapple'
    },
    'mai-tai': {
      name: 'Mai Tai', group: 'rum', shaken: true,
      ingredients: [
        { name: 'Rum', oz: 2, kind: 'alcohol' },
        { name: 'Orange liqueur', oz: 0.75, kind: 'alcohol' },
        { name: 'Lime juice', oz: 1, kind: 'mixer' },
        { name: 'Orgeat', oz: 0.5, kind: 'mixer' }
      ],
      garnish: 'Lime, mint'
    },
    margarita: {
      name: 'Margarita', group: 'tequila', shaken: true,
      ingredients: [
        { name: 'Tequila', oz: 2, kind: 'alcohol' },
        { name: 'Orange liqueur', oz: 0.75, kind: 'alcohol' },
        { name: 'Lime juice', oz: 1, kind: 'mixer' }
      ],
      garnish: 'Salt, lime'
    },
    paloma: {
      name: 'Paloma', group: 'tequila', shaken: false,
      ingredients: [
        { name: 'Tequila', oz: 2, kind: 'alcohol' },
        { name: 'Grapefruit soda', oz: 4, kind: 'mixer' },
        { name: 'Lime juice', oz: 0.5, kind: 'mixer' }
      ],
      garnish: 'Lime, salt'
    },
    'tequila-sunrise': {
      name: 'Tequila Sunrise', group: 'tequila', shaken: false,
      ingredients: [
        { name: 'Tequila', oz: 2, kind: 'alcohol' },
        { name: 'Orange juice', oz: 4, kind: 'mixer' },
        { name: 'Grenadine', oz: 0.5, kind: 'mixer' }
      ],
      garnish: 'Orange, cherry'
    },
    'old-fashioned': {
      name: 'Old Fashioned', group: 'whiskey', shaken: false,
      ingredients: [
        { name: 'Whiskey', oz: 2, kind: 'alcohol' },
        { name: 'Simple syrup', oz: 0.25, kind: 'mixer' }
      ],
      garnish: 'Orange, bitters'
    },
    'whiskey-sour': {
      name: 'Whiskey Sour', group: 'whiskey', shaken: true,
      ingredients: [
        { name: 'Whiskey', oz: 2, kind: 'alcohol' },
        { name: 'Lemon juice', oz: 1, kind: 'mixer' },
        { name: 'Simple syrup', oz: 0.75, kind: 'mixer' }
      ],
      garnish: 'Cherry, lemon'
    },
    manhattan: {
      name: 'Manhattan', group: 'whiskey', shaken: false,
      ingredients: [
        { name: 'Whiskey', oz: 2, kind: 'alcohol' },
        { name: 'Sweet vermouth', oz: 1, kind: 'alcohol' }
      ],
      garnish: 'Cherry, bitters'
    },
    'mint-julep': {
      name: 'Mint Julep', group: 'whiskey', shaken: false,
      ingredients: [
        { name: 'Whiskey', oz: 2.5, kind: 'alcohol' },
        { name: 'Simple syrup', oz: 0.5, kind: 'mixer' }
      ],
      garnish: 'Mint'
    },
    'gold-rush': {
      name: 'Gold Rush', group: 'whiskey', shaken: true,
      ingredients: [
        { name: 'Whiskey', oz: 2, kind: 'alcohol' },
        { name: 'Lemon juice', oz: 0.75, kind: 'mixer' },
        { name: 'Honey syrup', oz: 0.75, kind: 'mixer' }
      ],
      garnish: ''
    },
    'paper-plane': {
      name: 'Paper Plane', group: 'whiskey', shaken: true,
      ingredients: [
        { name: 'Whiskey', oz: 0.75, kind: 'alcohol' },
        { name: 'Amaro', oz: 0.75, kind: 'alcohol' },
        { name: 'Aperol', oz: 0.75, kind: 'alcohol' },
        { name: 'Lemon juice', oz: 0.75, kind: 'mixer' }
      ],
      garnish: ''
    },
    penicillin: {
      name: 'Penicillin', group: 'whiskey', shaken: true,
      ingredients: [
        { name: 'Whiskey', oz: 2, kind: 'alcohol' },
        { name: 'Lemon juice', oz: 0.75, kind: 'mixer' },
        { name: 'Honey syrup', oz: 0.75, kind: 'mixer' },
        { name: 'Ginger syrup', oz: 0.25, kind: 'mixer' }
      ],
      garnish: 'Ginger'
    },
    boulevardier: {
      name: 'Boulevardier', group: 'whiskey', shaken: false,
      ingredients: [
        { name: 'Whiskey', oz: 1.5, kind: 'alcohol' },
        { name: 'Campari', oz: 1, kind: 'alcohol' },
        { name: 'Sweet vermouth', oz: 1, kind: 'alcohol' }
      ],
      garnish: 'Orange'
    },
    'aperol-spritz': {
      name: 'Aperol Spritz', group: 'other', shaken: false,
      ingredients: [
        { name: 'Aperol', oz: 2, kind: 'alcohol' },
        { name: 'Prosecco', oz: 3, kind: 'alcohol' },
        { name: 'Club soda', oz: 1, kind: 'mixer' }
      ],
      garnish: 'Orange'
    },
    sidecar: {
      name: 'Sidecar', group: 'other', shaken: true,
      ingredients: [
        { name: 'Cognac', oz: 2, kind: 'alcohol' },
        { name: 'Orange liqueur', oz: 0.75, kind: 'alcohol' },
        { name: 'Lemon juice', oz: 0.75, kind: 'mixer' }
      ],
      garnish: 'Sugar, orange'
    },
    'amaretto-sour': {
      name: 'Amaretto Sour', group: 'other', shaken: true,
      ingredients: [
        { name: 'Amaretto', oz: 1.5, kind: 'alcohol' },
        { name: 'Lemon juice', oz: 1, kind: 'mixer' },
        { name: 'Simple syrup', oz: 0.5, kind: 'mixer' }
      ],
      garnish: 'Cherry, lemon'
    },
    caipirinha: {
      name: 'Caipirinha', group: 'other', shaken: true,
      ingredients: [
        { name: 'Cachaça', oz: 2, kind: 'alcohol' },
        { name: 'Lime juice', oz: 1, kind: 'mixer' },
        { name: 'Simple syrup', oz: 0.5, kind: 'mixer' }
      ],
      garnish: 'Lime'
    }
  };
  var RECIPE_IDS = Object.keys(RECIPES);

  var addEl = document.getElementById('add-cocktail');
  var slotsEl = document.getElementById('slots');
  var guestsEl = document.getElementById('guests');
  var hoursEl = document.getElementById('hours');
  var intensityEl = document.getElementById('intensity');
  var extraEl = document.getElementById('extra');
  var drinksEl = document.getElementById('drinks-each');
  var wineEl = document.getElementById('wine');
  var toastEl = document.getElementById('toast');
  var beerCheckEl = document.getElementById('serve-beer');
  var sizeEl = document.getElementById('bottle-size');
  var listEl = document.getElementById('list');
  var exportBtn = document.getElementById('export-pdf');
  var clientEl = document.getElementById('client-name');
  var occasionEl = document.getElementById('occasion');
  var dateEl = document.getElementById('event-date');
  if (!addEl || !slotsEl || !guestsEl || !listEl) return;

  var INTENSITY = PLANNING.intensity;

  var lastExport = null;
  var mastheadData = null;

  function fieldText(el) {
    return el && el.value ? String(el.value).trim() : '';
  }

  function formatEventDate(value) {
    if (!value) return '';
    var parts = String(value).split('-');
    if (parts.length !== 3) return String(value);
    var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    if (isNaN(d.getTime())) return String(value);
    return d.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  }

  var slots = [];

  function cloneIngredients(items) {
    return items.map(function (item) {
      return { name: item.name, oz: Number(item.oz) || 0, kind: item.kind };
    });
  }

  function cloneRecipe(id) {
    var recipe = RECIPES[id];
    return {
      recipeId: id,
      name: recipe.name,
      shaken: recipe.shaken,
      drinkOz: PLANNING.drinkOz,
      share: 0,
      ingredients: cloneIngredients(recipe.ingredients),
      garnish: recipe.garnish || ''
    };
  }

  function customSlot() {
    return {
      recipeId: 'custom',
      name: '',
      shaken: true,
      drinkOz: PLANNING.drinkOz,
      share: 0,
      ingredients: [
        { name: '', oz: 2, kind: 'alcohol' },
        { name: '', oz: 1, kind: 'mixer' }
      ],
      garnish: ''
    };
  }

  function ceil(n) {
    return Math.ceil(n);
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function qtyLabel(n, singular, plural) {
    if (n === 1) return '1 ' + singular;
    return n + ' ' + (plural || singular + 's');
  }

  function bottleSize() {
    return sizeEl && sizeEl.value === '1000' ? '1000' : '750';
  }

  function ozPerBottle() {
    return bottleSize() === '1000' ? OZ_PER_LITER : OZ_PER_BOTTLE;
  }

  function bottleSizeLabel() {
    return bottleSize() === '1000' ? '1 liter' : '750 ml';
  }

  function defaultShares(n) {
    if (n < 1) return [];
    var base = Math.floor(100 / n);
    var rem = 100 - base * n;
    var out = [];
    for (var i = 0; i < n; i++) {
      out.push(base + (i < rem ? 1 : 0));
    }
    return out;
  }

  function applyDefaultShares() {
    var shares = defaultShares(slots.length);
    for (var i = 0; i < slots.length; i++) {
      slots[i].share = shares[i];
    }
  }

  function recipePhoto(id) {
    if (!id || id === 'custom') return '';
    return '/images/cocktails/' + id + '.jpg';
  }

  function recipesInGroup(groupId) {
    return RECIPE_IDS.filter(function (id) {
      return RECIPES[id].group === groupId;
    }).sort(function (a, b) {
      return RECIPES[a].name.localeCompare(RECIPES[b].name);
    });
  }

  function fillCocktailSelect(select, selectedId, includeCustom) {
    select.innerHTML = '';
    GROUPS.forEach(function (group) {
      var ids = recipesInGroup(group.id);
      if (!ids.length) return;
      var optgroup = document.createElement('optgroup');
      optgroup.label = group.label;
      ids.forEach(function (id) {
        var opt = document.createElement('option');
        opt.value = id;
        opt.textContent = RECIPES[id].name;
        if (selectedId === id) opt.selected = true;
        optgroup.appendChild(opt);
      });
      select.appendChild(optgroup);
    });
    if (includeCustom) {
      var customOpt = document.createElement('option');
      customOpt.value = 'custom';
      customOpt.textContent = 'Custom';
      if (selectedId === 'custom') customOpt.selected = true;
      select.appendChild(customOpt);
    }
  }

  function shareTotal(active) {
    return active.reduce(function (sum, slot) {
      return sum + (Number(slot.share) || 0);
    }, 0);
  }

  function cocktailSharesOk(active) {
    if (!active || !active.length) return true;
    return Math.round(shareTotal(active)) === 100;
  }

  function distributeByShare(total, shares) {
    var n = shares.length;
    var sum = shares.reduce(function (acc, share) {
      return acc + (Number(share) || 0);
    }, 0);
    if (!n) return [];
    if (sum <= 0) {
      var even = Math.floor(total / n);
      var leftover = total - even * n;
      return shares.map(function (_, i) {
        return even + (i < leftover ? 1 : 0);
      });
    }
    var raw = shares.map(function (share) {
      return total * (Number(share) || 0) / sum;
    });
    var floors = raw.map(function (value) {
      return Math.floor(value);
    });
    var assigned = floors.reduce(function (acc, value) {
      return acc + value;
    }, 0);
    var rem = total - assigned;
    var order = raw.map(function (value, i) {
      return { i: i, frac: value - Math.floor(value) };
    }).sort(function (a, b) {
      return b.frac - a.frac;
    });
    for (var k = 0; k < rem && k < order.length; k++) {
      floors[order[k].i]++;
    }
    return floors;
  }

  function bottlesFromOz(oz) {
    return Math.max(1, ceil(oz / ozPerBottle()));
  }

  function bottleQty(oz) {
    return qtyLabel(bottlesFromOz(oz), 'bottle');
  }

  function bottleQtySized(oz) {
    return bottleQty(oz) + ' (' + bottleSizeLabel() + ')';
  }

  function wineBottleQty(count) {
    return qtyLabel(count, 'bottle') + ' (750 ml)';
  }

  function formatOz(n) {
    if (!isFinite(n)) return '0';
    var x = Math.round(n * 100) / 100;
    if (Math.abs(x - Math.round(x)) < 0.001) return String(Math.round(x));
    if (Math.abs(x * 10 - Math.round(x * 10)) < 0.001) return (Math.round(x * 10) / 10).toFixed(1);
    return x.toFixed(2).replace(/0$/, '');
  }

  function ingredientOz(slot, ingredient) {
    return Number(ingredient.oz) || 0;
  }

  function mixerQty(name, oz) {
    var key = name.toLowerCase();
    if (key.indexOf('espresso') !== -1) {
      return ceil(oz) + ' oz · ' + qtyLabel(ceil(oz), 'shot');
    }
    if (key.indexOf('syrup') !== -1) {
      return ceil(oz) + ' oz · make ' + qtyLabel(ceil(oz / 8), 'cup');
    }
    return qtyLabel(Math.max(1, ceil(oz / OZ_PER_LITER)), 'liter');
  }

  function addQty(map, key, oz, kind, meta) {
    if (!key || oz <= 0) return;
    if (!map[key]) map[key] = { name: key, oz: 0, kind: kind, meta: meta || {} };
    map[key].oz += oz;
  }

  function addCocktail(recipeId) {
    slots.push(recipeId === 'custom' ? customSlot() : cloneRecipe(recipeId));
    applyDefaultShares();
    renderPicker();
    renderSlots();
    render();
  }

  function removeCocktail(index) {
    slots.splice(index, 1);
    applyDefaultShares();
    renderPicker();
    renderSlots();
    render();
  }

  function fillSlot(index, recipeId) {
    var share = Number(slots[index].share) || 0;
    slots[index] = recipeId === 'custom' ? customSlot() : cloneRecipe(recipeId);
    slots[index].share = share;
    renderSlots();
    render();
  }

  function renderPicker() {
    fillCocktailSelect(addEl, '', true);
    var blank = document.createElement('option');
    blank.value = '';
    blank.textContent = 'Choose a cocktail';
    addEl.insertBefore(blank, addEl.firstChild);
    addEl.value = '';
    addEl.disabled = false;
  }

  function renderSlots() {
    slotsEl.innerHTML = '';
    slots.forEach(function (slot, index) {
      var card = document.createElement('div');
      card.className = 'slot';

      var photoSrc = recipePhoto(slot.recipeId);
      if (photoSrc) {
        var photo = document.createElement('div');
        photo.className = 'slot-photo';
        var img = document.createElement('img');
        img.src = photoSrc;
        img.alt = slotTitle(slot, index);
        img.addEventListener('error', function () {
          photo.hidden = true;
        });
        photo.appendChild(img);
        card.appendChild(photo);
      }

      var head = document.createElement('div');
      head.className = 'slot-head';

      var drinkCol = document.createElement('div');
      var label = document.createElement('span');
      label.className = 'field-label';
      label.textContent = 'Cocktail ' + (index + 1);
      drinkCol.appendChild(label);

      var select = document.createElement('select');
      fillCocktailSelect(select, slot.recipeId, true);
      select.addEventListener('change', function () {
        fillSlot(index, select.value);
      });
      drinkCol.appendChild(select);
      head.appendChild(drinkCol);

      var shareCol = document.createElement('div');
      var shareLabel = document.createElement('label');
      shareLabel.className = 'field-label';
      shareLabel.textContent = 'Share';
      shareCol.appendChild(shareLabel);
      var shareWrap = document.createElement('div');
      shareWrap.className = 'pct';
      var shareInput = document.createElement('input');
      shareInput.type = 'number';
      shareInput.min = '0';
      shareInput.max = '100';
      shareInput.step = '1';
      shareInput.value = Number(slot.share) || 0;
      shareInput.setAttribute('aria-label', 'Share of the night');
      shareInput.addEventListener('input', function () {
        slot.share = Number(shareInput.value) || 0;
        render();
        updateShareWarn();
      });
      shareWrap.appendChild(shareInput);
      shareWrap.appendChild(document.createTextNode('%'));
      shareCol.appendChild(shareWrap);
      head.appendChild(shareCol);

      var remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'remove-slot';
      remove.setAttribute('aria-label', 'Remove cocktail');
      remove.textContent = '×';
      remove.addEventListener('click', function () {
        removeCocktail(index);
      });
      head.appendChild(remove);
      card.appendChild(head);

      if (slot.recipeId === 'custom') {
        var nameWrap = document.createElement('div');
        nameWrap.className = 'custom-name';
        var nameInput = document.createElement('input');
        nameInput.type = 'text';
        nameInput.placeholder = 'What they asked for';
        nameInput.value = slot.name;
        nameInput.addEventListener('input', function () {
          slot.name = nameInput.value;
          render();
        });
        nameWrap.appendChild(nameInput);
        card.appendChild(nameWrap);

        var shaken = document.createElement('label');
        shaken.className = 'check';
        var shakenInput = document.createElement('input');
        shakenInput.type = 'checkbox';
        shakenInput.checked = slot.shaken;
        shakenInput.addEventListener('change', function () {
          slot.shaken = shakenInput.checked;
          render();
        });
        shaken.appendChild(shakenInput);
        shaken.appendChild(document.createTextNode('Shaken'));
        card.appendChild(shaken);
      }

      var rows = document.createElement('div');
      rows.className = 'ingredients';
      slot.ingredients.forEach(function (item, itemIndex) {
        rows.appendChild(ingredientRow(slot, item, itemIndex));
      });
      card.appendChild(rows);

      if (slot.recipeId === 'custom') {
        var add = document.createElement('button');
        add.type = 'button';
        add.className = 'add-ing';
        add.textContent = 'Add ingredient';
        add.addEventListener('click', function () {
          slot.ingredients.push({ name: '', oz: 0, kind: 'mixer' });
          renderSlots();
          render();
        });
        card.appendChild(add);
      }

      slotsEl.appendChild(card);
    });
    updateShareWarn();
  }

  function updateShareWarn() {
    var existing = slotsEl.querySelector('.share-warn');
    if (existing) existing.remove();
    if (!slots.length) return;
    var total = Math.round(shareTotal(slots));
    if (total === 100) return;
    var warn = document.createElement('p');
    if (total > 100) {
      warn.className = 'share-error share-warn';
      warn.textContent = 'Shares add to ' + total + '%. They need to equal 100%.';
    } else {
      warn.className = 'pct-warn share-warn';
      warn.textContent = 'Shares add to ' + total + '%';
    }
    slotsEl.appendChild(warn);
  }

  function ingredientRow(slot, item, itemIndex) {
    var row = document.createElement('div');
    row.className = 'ing-row';

    if (slot.recipeId === 'custom') {
      var name = document.createElement('input');
      name.type = 'text';
      name.className = 'ing-name';
      name.placeholder = 'Ingredient';
      name.value = item.name;
      name.addEventListener('input', function () {
        item.name = name.value;
        render();
      });
      row.appendChild(name);

      var kind = document.createElement('select');
      kind.className = 'ing-kind';
      [
        { value: 'alcohol', label: 'They buy' },
        { value: 'mixer', label: 'We bring' }
      ].forEach(function (optData) {
        var opt = document.createElement('option');
        opt.value = optData.value;
        opt.textContent = optData.label;
        if (item.kind === optData.value) opt.selected = true;
        kind.appendChild(opt);
      });
      kind.addEventListener('change', function () {
        item.kind = kind.value;
        render();
      });
      row.appendChild(kind);
    } else {
      var nameText = document.createElement('span');
      nameText.className = 'ing-label';
      nameText.textContent = item.name;
      row.appendChild(nameText);
    }

    var ozWrap = document.createElement('label');
    ozWrap.className = 'pct';
    var ozInput = document.createElement('input');
    ozInput.type = 'number';
    ozInput.min = '0';
    ozInput.max = String(PLANNING.drinkOz);
    ozInput.step = '0.25';
    ozInput.value = formatOz(item.oz);
    ozInput.setAttribute('aria-label', 'Ounces in the drink');
    ozInput.addEventListener('input', function () {
      item.oz = Number(ozInput.value) || 0;
      render();
    });
    ozWrap.appendChild(ozInput);
    ozWrap.appendChild(document.createTextNode('oz'));
    row.appendChild(ozWrap);

    if (slot.recipeId === 'custom' && slot.ingredients.length > 1) {
      var remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'remove-ing';
      remove.setAttribute('aria-label', 'Remove ingredient');
      remove.textContent = '×';
      remove.addEventListener('click', function () {
        slot.ingredients.splice(itemIndex, 1);
        renderSlots();
        render();
      });
      row.appendChild(remove);
    }

    return row;
  }

  function slotTitle(slot, index) {
    var name = (slot.name || '').trim();
    if (name) return name;
    return 'Signature ' + (index + 1);
  }

  function validSlots() {
    return slots.filter(function (slot) {
      return slot.ingredients.some(function (item) {
        return (item.name || '').trim() && Number(item.oz) > 0;
      });
    });
  }

  function extraPct() {
    if (!extraEl || extraEl.value === '') return PLANNING.defaultBufferPct;
    var n = Number(extraEl.value);
    if (!isFinite(n) || n < 0) n = 0;
    if (n > 50) n = 50;
    return n;
  }

  function withExtra(oz, extra) {
    return oz * (1 + extra / 100);
  }

  function alcoholNote(requiredOz, extra) {
    var needed = Math.round(requiredOz);
    if (!extra) return needed + ' oz';
    return needed + ' oz · ' + Math.round(withExtra(requiredOz, extra)) + ' oz with ' + extra + '% extra';
  }

  function beerLabel(count) {
    var bottles = qtyLabel(count, 'bottle');
    if (count < PLANNING.beersPerCase) return bottles;
    return bottles + ' · ' + qtyLabel(Math.floor(count / PLANNING.beersPerCase), 'case') + ' of 24';
  }

  function glassBottles(glasses, perBottle, extra) {
    if (glasses <= 0) return 0;
    return Math.max(1, ceil(withExtra(glasses, extra) / perBottle));
  }

  function countNote(count, extra, unit) {
    if (!extra) return count + ' ' + unit;
    return count + ' ' + unit + ' · ' + Math.round(withExtra(count, extra)) + ' with ' + extra + '% extra';
  }

  function render() {
    var guests = parseInt(guestsEl.value, 10);
    var hours = parseInt(hoursEl && hoursEl.value, 10);
    var intensity = (INTENSITY[intensityEl && intensityEl.value] || INTENSITY.moderate);
    var extra = extraPct();
    if (!guests || guests < 1) guests = 25;
    if (guests > 200) guests = 200;
    if (!hours || hours < 3) hours = 3;
    if (hours > 6) hours = 6;

    var estimated = ceil(guests * hours * intensity.rate);
    var drinksEach = drinksEl && drinksEl.value !== '' ? Number(drinksEl.value) : 0;
    if (!isFinite(drinksEach) || drinksEach < 0) drinksEach = 0;
    if (drinksEach > 12) drinksEach = 12;
    var usedEach = drinksEach >= 1;
    var totalDrinks = usedEach ? ceil(guests * drinksEach) : estimated;

    var active = validSlots();
    var cocktailDrinks = active.length ? totalDrinks : 0;
    var beerDrinks = beerCheckEl && beerCheckEl.checked ? totalDrinks : 0;
    var redGlasses = 0;
    var whiteGlasses = 0;
    var wineChoice = wineEl && wineEl.value ? wineEl.value : 'none';
    if (wineChoice === 'red') {
      redGlasses = totalDrinks;
    } else if (wineChoice === 'white') {
      whiteGlasses = totalDrinks;
    } else if (wineChoice === 'both') {
      var wineSplit = distributeByShare(totalDrinks, [50, 50]);
      redGlasses = wineSplit[0];
      whiteGlasses = wineSplit[1];
    }
    var toastPeople = toastEl && toastEl.checked ? guests : 0;

    var clientName = fieldText(clientEl);
    var occasion = fieldText(occasionEl);
    var eventDate = formatEventDate(fieldText(dateEl));
    var letterBits = [clientName, occasion, eventDate].filter(Boolean);

    var html = '<div class="estimate"><h2>The night</h2>';
    if (letterBits.length) {
      html += '<p class="summary">' + letterBits.map(escapeHtml).join(' · ') + '</p>';
    }
    html += '<p class="summary">' + guests + ' people · ' + hours + (hours === 1 ? ' hour' : ' hours') + ' · ' + intensity.label + '</p>';

    var hasCocktails = active.length > 0 && cocktailDrinks > 0;
    var beerBuy = beerDrinks > 0 ? Math.max(1, ceil(withExtra(beerDrinks, extra))) : 0;
    var redBuy = glassBottles(redGlasses, PLANNING.glassesPerWine, extra);
    var whiteBuy = glassBottles(whiteGlasses, PLANNING.glassesPerWine, extra);
    var toastBuy = glassBottles(toastPeople, PLANNING.glassesPerChampagne, extra);
    var table = [];
    if (beerBuy) {
      table.push({
        left: 'Beer',
        right: beerLabel(beerBuy),
        pdfRight: beerLabel(beerBuy),
        note: countNote(beerDrinks, extra, beerDrinks === 1 ? 'beer' : 'beers')
      });
    }
    if (redBuy) {
      table.push({
        left: 'Red wine',
        right: qtyLabel(redBuy, 'bottle'),
        pdfRight: wineBottleQty(redBuy),
        note: countNote(redGlasses, extra, redGlasses === 1 ? 'glass' : 'glasses')
      });
    }
    if (whiteBuy) {
      table.push({
        left: 'White wine',
        right: qtyLabel(whiteBuy, 'bottle'),
        pdfRight: wineBottleQty(whiteBuy),
        note: countNote(whiteGlasses, extra, whiteGlasses === 1 ? 'glass' : 'glasses')
      });
    }
    if (toastBuy) {
      table.push({
        left: 'Champagne',
        right: qtyLabel(toastBuy, 'bottle'),
        pdfRight: wineBottleQty(toastBuy),
        note: countNote(toastPeople, extra, toastPeople === 1 ? 'glass' : 'glasses') + ' · toast'
      });
    }

    if (!hasCocktails && !table.length) {
      html += '<p class="empty">Choose a cocktail, or set beer, wine, or a toast.</p></div>';
      listEl.innerHTML = html;
      lastExport = null;
      if (exportBtn) exportBtn.classList.remove('is-ready');
      return;
    }

    var drinkCounts = hasCocktails ? distributeByShare(cocktailDrinks, active.map(function (slot) {
      return slot.share;
    })) : [];
    var alcohol = {};
    var mixers = {};
    var iceLb = hasCocktails ? 20 : 0;
    var perCocktail = [];

    if (hasCocktails) {
      active.forEach(function (slot, index) {
        var servings = drinkCounts[index];
        iceLb += servings * (slot.shaken ? 0.55 : 0.35);
        var lines = [];
        slot.ingredients.forEach(function (item) {
          var name = (item.name || '').trim();
          if (!name || Number(item.oz) <= 0) return;
          var oz = ingredientOz(slot, item) * servings;
          addQty(item.kind === 'alcohol' ? alcohol : mixers, name, oz, item.kind);
          lines.push({
            name: name,
            pour: Number(item.oz) || 0,
            oz: oz,
            kind: item.kind
          });
        });
        perCocktail.push({
          name: slotTitle(slot, index),
          share: Number(slot.share) || 0,
          drinks: servings,
          lines: lines,
          garnish: slot.garnish
        });
      });
      iceLb = Math.ceil(iceLb / 10) * 10;
    }

    var bags = iceLb ? Math.ceil(iceLb / 20) : 0;

    html += '<div class="group"><h3>Drinks</h3><ul>';
    html += '<li><span>' + (usedEach ? drinksEach + ' each' : 'Estimated') + '</span><span>' + totalDrinks + ' drinks</span></li>';
    if (cocktailDrinks) {
      html += '<li><span>Cocktails</span><span>' + cocktailDrinks + '</span></li>';
    }
    if (beerDrinks) {
      html += '<li><span>Beer</span><span>' + beerDrinks + '</span></li>';
    }
    if (redGlasses) {
      html += '<li><span>Red wine</span><span>' + redGlasses + '</span></li>';
    }
    if (whiteGlasses) {
      html += '<li><span>White wine</span><span>' + whiteGlasses + '</span></li>';
    }
    if (toastPeople) {
      html += '<li><span>Champagne toast</span><span>' + toastPeople + '</span></li>';
    }
    perCocktail.forEach(function (drink) {
      html += '<li><span>' + escapeHtml(drink.name) + ' · ' + Math.round(drink.share) + '%</span><span>' + Math.round(drink.drinks) + '</span></li>';
    });
    html += '</ul></div></div>';

    function listGroup(title, items, format) {
      var keys = Object.keys(items).sort();
      if (!keys.length) return '';
      var block = '<div class="group"><h3>' + title + '</h3><ul>';
      keys.forEach(function (key) {
        block += '<li><span>' + escapeHtml(items[key].name) + '</span><span>' + format(items[key]) + '</span></li>';
      });
      return block + '</ul></div>';
    }

    html += '<h2>They buy</h2>';
    html += '<p class="summary">' + bottleSizeLabel() + (extra ? ' · ' + extra + '% extra' : '') + '</p>';

    if (table.length) {
      html += '<div class="group"><ul>';
      table.forEach(function (item) {
        html += '<li><span>' + escapeHtml(item.left) + '<span class="qty-note">' + escapeHtml(item.note) + '</span></span><span>' + escapeHtml(item.right) + '</span></li>';
      });
      html += '</ul></div>';
    }

    var buyKeys = Object.keys(alcohol).sort();
    if (buyKeys.length) {
      html += '<div class="group"><ul>';
      buyKeys.forEach(function (key) {
        var item = alcohol[key];
        html += '<li><span>' + escapeHtml(item.name) + '<span class="qty-note">' + alcoholNote(item.oz, extra) + '</span></span><span>' + bottleQty(withExtra(item.oz, extra)) + '</span></li>';
      });
      html += '</ul></div>';
    }

    perCocktail.forEach(function (drink) {
      var alcoholLines = drink.lines.filter(function (line) {
        return line.kind === 'alcohol';
      });
      if (!alcoholLines.length) return;
      html += '<div class="group"><h3>' + escapeHtml(drink.name) + '</h3><ul>';
      alcoholLines.forEach(function (line) {
        html += '<li><span>' + escapeHtml(line.name) + '</span><span>' + bottleQty(withExtra(line.oz, extra)) + '</span></li>';
      });
      html += '</ul></div>';
    });

    html += '<div class="house">';
    html += '<p class="house-label">For the bar</p>';
    html += listGroup('We bring', mixers, function (item) {
      return mixerQty(item.name, item.oz);
    });

    if (iceLb) {
      html += '<div class="group"><h3>Ice</h3><ul>';
      html += '<li><span>Cube ice</span><span>' + iceLb + ' lb · ' + bags + (bags === 1 ? ' bag of 20' : ' bags of 20') + '</span></li>';
      html += '</ul></div>';
    }

    if (perCocktail.length) {
      html += '<div class="group breakdown"><h3>By cocktail</h3>';
      perCocktail.forEach(function (drink) {
        html += '<p class="drink-name">' + escapeHtml(drink.name) + ' · ' + Math.round(drink.drinks) + ' drinks</p><ul>';
        drink.lines.forEach(function (line) {
          html += '<li><span>' + escapeHtml(line.name) + ' · ' + formatOz(line.pour) + ' oz</span><span>' + ceil(line.oz) + ' oz</span></li>';
        });
        if (drink.garnish) {
          html += '<li><span>' + escapeHtml(drink.garnish) + '</span><span>From the kit</span></li>';
        }
        html += '</ul>';
      });
      html += '</div>';
    }
    html += '</div>';

    listEl.innerHTML = html;

    lastExport = {
      client: clientName,
      occasion: occasion,
      date: eventDate,
      guests: guests,
      hours: hours,
      table: table.map(function (item) {
        return { left: item.left, right: item.pdfRight || item.right };
      }),
      cocktails: perCocktail.map(function (drink) {
        return {
          name: drink.name,
          bottles: drink.lines.filter(function (line) {
            return line.kind === 'alcohol';
          }).map(function (line) {
            return { left: line.name, right: bottleQtySized(withExtra(line.oz, extra)) };
          })
        };
      }).filter(function (drink) {
        return drink.bottles.length > 0;
      })
    };
    if (exportBtn) {
      var ready = (lastExport.cocktails.length || lastExport.table.length) && cocktailSharesOk(active);
      if (ready) exportBtn.classList.add('is-ready');
      else exportBtn.classList.remove('is-ready');
    }
  }

  function jsPdfCtor() {
    if (window.jspdf && window.jspdf.jsPDF) return window.jspdf.jsPDF;
    if (window.jsPDF) return window.jsPDF;
    return null;
  }

  function loadImageData(url) {
    if (mastheadData) return Promise.resolve(mastheadData);
    return fetch(url).then(function (res) {
      if (!res.ok) throw new Error('masthead');
      return res.blob();
    }).then(function (blob) {
      return new Promise(function (resolve, reject) {
        var reader = new FileReader();
        reader.onload = function () {
          var img = new Image();
          img.onload = function () {
            mastheadData = {
              data: reader.result,
              w: img.naturalWidth,
              h: img.naturalHeight
            };
            resolve(mastheadData);
          };
          img.onerror = reject;
          img.src = reader.result;
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
    });
  }

  function writePdf(JsPDF, masthead, data) {
    var doc = new JsPDF({ unit: 'pt', format: 'letter' });
    var pageW = 612;
    var pageH = 792;
    var left = 54;
    var width = pageW - left * 2;
    var bottom = pageH - 96;
    var y = 0;
    var cream = [244, 240, 232];
    var ink = [22, 20, 20];
    var mute = [92, 88, 84];
    var rule = [214, 206, 192];
    var gold = [201, 168, 76];

    function paint() {
      doc.setFillColor(cream[0], cream[1], cream[2]);
      doc.rect(0, 0, pageW, pageH, 'F');
    }

    function need(space) {
      if (y + space <= bottom) return;
      doc.addPage();
      paint();
      y = 54;
    }

    function row(leftText, rightText, boldLeft, indent) {
      var x = left + (indent || 0);
      need(22);
      doc.setFont('times', boldLeft ? 'bold' : 'normal');
      doc.setFontSize(11);
      doc.setTextColor(boldLeft ? ink[0] : mute[0], boldLeft ? ink[1] : mute[1], boldLeft ? ink[2] : mute[2]);
      doc.text(String(leftText), x, y);
      doc.setFont('times', 'normal');
      doc.setTextColor(ink[0], ink[1], ink[2]);
      var right = String(rightText);
      doc.text(right, left + width - doc.getTextWidth(right), y);
      y += 5;
      doc.setDrawColor(rule[0], rule[1], rule[2]);
      doc.setLineWidth(0.5);
      doc.line(x, y, left + width, y);
      y += 13;
    }

    function labeled(label, value) {
      need(18);
      doc.setFont('times', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(ink[0], ink[1], ink[2]);
      var prefix = label + ': ';
      doc.text(prefix, left, y);
      var labelW = doc.getTextWidth(prefix);
      doc.setFont('times', 'normal');
      doc.text(String(value), left + labelW, y);
      y += 16;
    }

    paint();
    y = 40;
    if (masthead && masthead.data) {
      var imgW = 200;
      var imgH = imgW * (masthead.h / masthead.w);
      doc.addImage(masthead.data, 'PNG', (pageW - imgW) / 2, 32, imgW, imgH, undefined, 'FAST');
      y = 32 + imgH + 36;
    }

    need(90);
    doc.setFont('times', 'bold');
    doc.setFontSize(18);
    doc.setTextColor(ink[0], ink[1], ink[2]);
    doc.text('Shopping List', pageW / 2, y, { align: 'center' });
    y += 10;
    doc.setDrawColor(gold[0], gold[1], gold[2]);
    doc.setLineWidth(0.7);
    doc.line(pageW / 2 - 20, y, pageW / 2 + 20, y);
    y += 26;

    if (data.client) labeled('Name', data.client);
    if (data.occasion) labeled('Event', data.occasion);
    if (data.date) labeled('Date', data.date);
    if (data.client || data.occasion || data.date) y += 10;

    var people = Number(data.guests) || 0;
    var nightHours = Number(data.hours) || 0;
    if (people || nightHours) {
      need(52);
      if (people) labeled('Number of People', people);
      if (nightHours) labeled('Duration', nightHours + (nightHours === 1 ? ' Hour' : ' Hours'));
      y += 12;
    }

    doc.setDrawColor(rule[0], rule[1], rule[2]);
    doc.setLineWidth(0.5);
    doc.line(left, y, left + width, y);
    y += 22;

    doc.setFont('times', 'normal');
    (data.table || []).forEach(function (item) { row(item.left, item.right, true); });
    if ((data.table || []).length && (data.cocktails || []).length) y += 12;

    (data.cocktails || []).forEach(function (drink) {
      need(36 + drink.bottles.length * 22);
      doc.setFont('times', 'bold');
      doc.setFontSize(13);
      doc.setTextColor(ink[0], ink[1], ink[2]);
      doc.text(drink.name, left, y);
      y += 16;
      drink.bottles.forEach(function (item) { row(item.left, item.right, false, 12); });
      y += 10;
    });

    var footerY = pageH - 68;
    if (y + 36 > footerY) {
      need(40);
      footerY = y + 28;
    }
    doc.setDrawColor(gold[0], gold[1], gold[2]);
    doc.setLineWidth(0.5);
    doc.line(left, footerY - 18, left + width, footerY - 18);
    doc.setFont('times', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(ink[0], ink[1], ink[2]);
    doc.text('The Drink Is Right', left, footerY);
    doc.setFontSize(10);
    doc.setTextColor(138, 134, 128);
    doc.text('New York City', left, footerY + 14);

    doc.setProperties({
      title: 'Shopping List' + (data.client ? ' — ' + data.client : ''),
      author: 'The Drink Is Right',
      creator: 'The Drink Is Right'
    });

    var blob = doc.output('blob');
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = 'shopping-list.pdf';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1500);
  }

  function exportPdf() {
    if (!lastExport || !exportBtn) return;
    if (!cocktailSharesOk(validSlots())) return;
    var JsPDF = jsPdfCtor();
    if (!JsPDF) {
      window.print();
      return;
    }
    exportBtn.disabled = true;
    loadImageData('/images/logo-pdf-hires.png').catch(function () {
      return null;
    }).then(function (masthead) {
      writePdf(JsPDF, masthead, lastExport);
    }).catch(function () {
      window.print();
    }).then(function () {
      exportBtn.disabled = false;
    });
  }

  if (exportBtn) {
    exportBtn.addEventListener('click', exportPdf);
  }

  addEl.addEventListener('change', function () {
    var id = addEl.value;
    if (!id) return;
    addCocktail(id);
  });

  ['change', 'input'].forEach(function (evt) {
    guestsEl.addEventListener(evt, render);
    if (hoursEl) hoursEl.addEventListener(evt, render);
    if (intensityEl) intensityEl.addEventListener(evt, render);
    if (extraEl) extraEl.addEventListener(evt, render);
    if (drinksEl) drinksEl.addEventListener(evt, render);
    if (wineEl) wineEl.addEventListener(evt, render);
    if (toastEl) toastEl.addEventListener(evt, render);
    if (beerCheckEl) beerCheckEl.addEventListener(evt, render);
    if (sizeEl) sizeEl.addEventListener(evt, render);
    if (clientEl) clientEl.addEventListener(evt, render);
    if (occasionEl) occasionEl.addEventListener(evt, render);
    if (dateEl) dateEl.addEventListener(evt, render);
  });

  renderPicker();
  renderSlots();
  render();
})();
