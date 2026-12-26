/* Compact ability cards: no duplicate data-stat bindings and no external dependencies. */
(function () {
  'use strict';
  var compactSources=[];
  var compactCards=[];
  var selectedLabels=/\b(damage|dps|healing|shield|cooldown|rate of fire|range|speed|ammo capacity|ammo consumption|ammo is consumed|maximum|radius|duration|pellet|ticks per second|respawn|reload time|recharge time|arm time|health|strike delay|jump height|thrust|highlight duration|tracking duration|scan duration|cloud duration|climb speed reduction|weakspot duration|combo timer|swing time|base damage|added damage)\b/i;
  var excludeLabels=/\b(spread|rotation|angle|reload delay|movement modifier|jetpack|acquire|maintain|minimum ammo|decay during cooldown|tick rate|tick frequency|update tick|attack tick|ticks per second|explosion radius|spotter alarm|homing range|gravity while airborne|knockdown magnitude)\b/i;
  var healingBurstCompactEids=new Set([
    'Caira::item3.notes',
    'Slim::item3.notes',
    'Val::item3.notes',
    'Lazarus::item3.notes',
    'Emet::item3.notes',
    'Paladin Parnell::item3.notes'
  ]);
  // Preserve inline markup (including Tesla Mine's colored stage names)
  // while excluding the verbose stat lists and other block content.
  function firstLine(notes){
    var fragment=document.createDocumentFragment();
    for(var n=notes.firstChild;n;n=n.nextSibling){
      if(n.nodeType===1 && /^(UL|OL|DETAILS|P|DIV|TABLE|H[1-6])$/.test(n.tagName)) break;
      if(n.nodeType===3 || n.nodeType===1) fragment.appendChild(n.cloneNode(true));
    }
    return fragment;
  }
  function statRank(li,position){
    var s=(li.textContent||'').toLowerCase();
    if(excludeLabels.test(s)) return -100;
    var score=0;
    if(/damage.*per second|healing.*per second|shield.*per second/.test(s)) score+=125;
    else if(/damage|healing|shield/.test(s)) score+=110;
    else if(/cooldown/.test(s)) score+=96;
    else if(/reload time|recharge time|ammo consumption|ammo is consumed|ammo capacity|arm time|strike delay|combo timer|swing time|climb speed reduction|weakspot duration|cloud duration|highlight duration|tracking duration|scan duration|jump height|thrust/.test(s)) score+=90;
    else if(/duration|range|maximum|radius|speed|health/.test(s)) score+=76;
    else if(/rate of fire|pellet/.test(s)) score+=55;
    else score+=20;
    if(!selectedLabels.test(s)) score-=60;
    return score - position*.5;
  }
  // Some stat templates keep the % symbol outside the numeric span.
  // Read the source row as well as its value so compact cards never lose
  // percentage units when stats are populated from the external JSON.
  function sourceUsesPercent(li){
    return /(?:\d|…|—)\s*%/.test(li.textContent||'');
  }
  function ensurePercentUnit(value, expected){
    var text=String(value||'').trim().replace(/\s+%/g,'%');
    if(!expected || !text || /[…—]/.test(text)) return text;
    // Retain explicit signs, preserve already-formatted values, and don't
    // add % to multipliers, seconds, or other non-numeric values.
    return text.split(/\s*\/\s*/).map(function(piece){
      return /^[+−-]?\d[\d,]*(?:\.\d+)?%?$/.test(piece)
        ? piece.replace(/%?$/,'%') : piece;
    }).join(' / ');
  }
  function formattedStat(li){
    var text=(li.textContent||'').replace(/\s+/g,' ').trim();
    // A Stage/Rank legend describes the columns, not the stat itself.
    var body=text.replace(/\(\s*(?:Stage|Rank)\s*1\s*\|\s*2\s*\|\s*3\s*\)/gi,'').trim();
    var rankNodes=Array.from(li.querySelectorAll('.rank-val'));
    var values=rankNodes.length
      ? rankNodes.map(function(e){return e.textContent.trim();})
      : (body.match(/[+−-]?\d[\d,]*(?:\.\d+)?%?|…/g)||[]).slice(0,1);
    var unknown=values.length===0 || values.some(function(v){return v.includes('…') || v==='—';}) || /:\s*—/.test(body);
    // The detail row and compact caption use the same stat name and units.
    // Many source labels read like "Damage of 30 per tick". The compact
    // tile puts 30 above its caption, so remove the connecting "of" *before*
    // removing the numeric value (also handles unknown JSON placeholders).
    // This leaves natural captions such as "Damage per tick", "Cooldown",
    // "Damage to deployables in the cloud", and "Damage Reduction".
    var captionBody=body.replace(/\bof\s+(?=[+−-]?(?:\d|…|—))/gi,'');
    var label=captionBody.replace(/[+−-]?\d[\d,]*(?:\.\d+)?%?|…|—/g,' ')
      .replace(/\s*\|\s*/g,' ')
      .replace(/%/g,' ') // Percentage symbol belongs with the number above.
      .replace(/\s+/g,' ').trim();
    // The weak-point multiplier's symbol belongs with its numeric value,
    // not the compact stat description (e.g. '... by ×').
    label=label.replace(/\s+by\s*×\s*$/i,'');
    // Also remove dangling connectors if any dynamic stat uses a different
    // text shape, without stripping meaningful phrases like "Number of mines".
    label=label.replace(/\bof\b(?=\s*(?:per\b|to\b|upon\b|on\b|when\b|while\b|before\b|after\b|$))/gi,'')
      .replace(/\s+/g,' ').trim();
    // Units appear with the value, not twice in the compact card.
    var units='';
    if(/\bshots? per minute\b/i.test(label)) {
      units=' shots/min'; label=label.replace(/\bshots? per minute\b/gi,'');
    } else if(/\bper second\b/i.test(label)) {
      units='/s'; label=label.replace(/\bper second\b/gi,'');
    } else if(/\bseconds?\b/i.test(label)) units='s';
    else if(/\bmeters?\b/i.test(label)) units='m';
    else if(/\bdegrees?\b/i.test(label)) units='°';
    label=label.replace(/\bseconds?\b|\bmeters?\b|\bdegrees?\b/gi,'').replace(/\s+/g,' ').trim();
    if(!label) label='Statistic';
    if(unknown) return {value:'—',label:label};
    var numeric=values.map(function(v){
      return ensurePercentUnit(v.replace(/\s/g,''),sourceUsesPercent(li));
    });
    var value=numeric.join(' / ');
    if(numeric.length===1 && units && !/[a-z°%]/i.test(value)) value+=units;
    return {value:value,label:label};
  }
  // Multi-stage abilities use one base-damage highlight plus their useful
  // gameplay stats. Values are read from existing JSON-bound detailed rows;
  // no stat values are hardcoded or fetched separately.
  var compactStatSelections = {
    'Renegade Abe::item0.notes': [
      {ids:['renegade-abe.abilities.penitence.hip-fire.damage-of-per-pellet','renegade-abe.abilities.penitence.hip-fire.alt-fire-damage-of-per-pellet'],label:'Damage per pellet (primary / alternate)'},
      {ids:['renegade-abe.abilities.penitence.hip-fire.pellet-count-of-per-shot','renegade-abe.abilities.penitence.hip-fire.alt-fire-burst-of-shots'],calculate:'product-groups',groups:[[0],[0,1]],label:'Pellets fired (primary / alt-fire; 2 shots simultaneously)'},
      {id:'renegade-abe.abilities.penitence.main.ammo-capacity-of', label:'Ammo capacity'},
      {id:'renegade-abe.abilities.penitence.main.reload-time-of-seconds', label:'Reload time'},
      {ids:['renegade-abe.abilities.penitence.penitence-dot.damage-of-per-second','renegade-abe.abilities.penitence.penitence-dot.update-tick-frequency-of'],calculate:'divide',label:'Poison damage per tick'},
      {id:'renegade-abe.abilities.penitence.penitence-dot.duration-of-seconds',label:'Poison duration'}
    ],
    'Crow::item1.notes': [
      {ids:['crow.abilities.stasis-gun.rapid-fire.projectile-speed-of-meters-per-second','crow.abilities.stasis-gun.charged-shot.projectile-speed-of-meters-per-second'],label:'Projectile speed (uncharged / charged)'},
      {ids:['crow.abilities.stasis-gun.rapid-fire.duration-of-seconds','crow.abilities.stasis-gun.charged-shot.duration-of-seconds'],label:'Duration (uncharged / charged)'},
      {ids:['crow.abilities.stasis-gun.rapid-fire.movement-speed-reduction-of','crow.abilities.stasis-gun.charged-shot.movement-speed-reduction-of'],label:'Movement speed reduction'},
      {id:'crow.abilities.stasis-gun.charged-shot.charge-up-time-of-second',label:'Charge-up time'},
      {id:'crow.abilities.stasis-gun.main.rate-of-fire-of',label:'Rate of fire'}
    ],
    'Crow::item2.notes': [
      {id:'crow.abilities.pet-batray.monster-detection.highlight-duration-of-seconds', label:'Highlight duration'},
      {id:'crow.abilities.pet-batray.main.flight-speed-of-meters-per-second', label:'Gobi flight speed'},
      {id:'crow.abilities.pet-batray.main.flight-range-of-meters', label:'Flight range'},
      {id:'crow.abilities.pet-batray.main.detection-radius-of-meters', label:'Detection radius'}
    ],
    'Crow::item3.notes': [
      {id:'crow.abilities.planet-scanner.main.tracking-duration-of-seconds',label:'Tracking duration'},
      {id:'crow.abilities.planet-scanner.main.recharge-time-of-seconds',label:'Cooldown'},
      {ids:['crow.abilities.planet-scanner.main.run-speed-of-for-seconds-after-scanning','crow.abilities.planet-scanner.main.sprint-speed-of-for-seconds-after-scanning'],calculate:'speed-pair',label:'Run / sprint speed bonus'},
      {id:'crow.abilities.planet-scanner.main.dodge-thrust-bonus-of-for-seconds-after-scanning',label:'Dodge thrust bonus'}
    ],
    'Slim::item0.notes': [
      {ids:['slim.abilities.leech-gun.main.damage-of-per-pellet','slim.abilities.leech-gun.main.pellet-count-of-per-shot'],label:'Damage per pellet × pellets per shot'},
      {id:'slim.abilities.leech-gun.main.rate-of-fire-of',label:'Rate of fire'},
      {ids:['slim.abilities.leech-gun.main.maximum-cooldown-reduction-of-seconds-per-shot','slim.abilities.leech-gun.main.recharges-the-class-ability-by-seconds-per-pellet-hit'],label:'Heal Burst cooldown saved (max/shot, per pellet)'},
      {id:'slim.abilities.leech-gun.main.reload-time-of-seconds', label:'Reload time'},
      {id:'slim.abilities.leech-gun.main.ammo-capacity-of', label:'Ammo capacity'}
    ],
    'Hank::item0.notes': [
      {id:'hank.abilities.laser-cutter.main.damage-of-per-tick',label:'Damage per tick'},
      {id:'hank.abilities.laser-cutter.main.ammo-is-consumed-every-seconds',label:'Ammo consumption interval (s)'},
      {id:'hank.abilities.laser-cutter.main.reload-time-of-seconds',label:'Recharge time'},
      {id:'hank.abilities.laser-cutter.main.ammo-capacity-of',label:'Ammo capacity'}
    ],
    'Tech Sergeant Hank::item0.notes': [
      {id:'tech-sergeant-hank.abilities.laser-cannon.main.damage-of-per-tick',label:'Damage per tick'},
      {id:'tech-sergeant-hank.abilities.laser-cannon.main.ammo-is-consumed-every-seconds',label:'Ammo consumption interval (s)'},
      {id:'tech-sergeant-hank.abilities.laser-cannon.main.reload-time-of-seconds',label:'Recharge time'},
      {id:'tech-sergeant-hank.abilities.laser-cannon.main.ammo-capacity-of',label:'Ammo capacity'}
    ],
    'Caira::item0.notes': [
      {id:'caira.abilities.napalm-grenade-launcher.main.direct-damage-of-per-grenade',label:'Direct damage'},
      {id:'caira.abilities.napalm-grenade-launcher.napalm-burn-dot.damage-of-per-second',label:'Burn damage per second'},
      {id:'caira.abilities.napalm-grenade-launcher.napalm-burn-dot.duration-of-seconds',label:'Burn duration'},
      {id:'caira.abilities.napalm-grenade-launcher.main.ammo-capacity-of',label:'Ammo capacity'},
      {id:'caira.abilities.napalm-grenade-launcher.main.reload-time-of-seconds',label:'Reload time'}
    ],
    'Caira::item1.notes': [
      {ids:['caira.abilities.healing-grenade-launcher.main.normal-healing-for-teammates-of-per-grenade','caira.abilities.healing-grenade-launcher.main.incapacitated-healing-for-teammates-of-per-grenade','caira.abilities.healing-grenade-launcher.main.normal-healing-for-self-of-per-grenade'],label:'Healing (allies / downed / self)'},
      {id:'caira.abilities.healing-grenade-launcher.main.ammo-capacity-of',label:'Ammo capacity'},
      {id:'caira.abilities.healing-grenade-launcher.main.rate-of-fire-of',label:'Rate of fire'},
      {id:'caira.abilities.healing-grenade-launcher.main.reload-time-of-seconds',label:'Reload time'}
    ],
    'Caira::item2.notes': [
      {id:'caira.abilities.acceleration-field.main.radius-of-meters',label:'Field radius'},
      {ids:['caira.abilities.acceleration-field.while-active.run-speed-of','caira.abilities.acceleration-field.while-active.sprint-speed-of'],label:'Run / sprint speed increase'},
      {id:'caira.abilities.acceleration-field.main.active-duration-of-seconds',label:'Duration'},
      {id:'caira.abilities.acceleration-field.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Caira::item3.notes': [
      {ids:['caira.abilities.healing-burst.main.normal-healing-for-teammates-of','caira.abilities.healing-burst.main.incapacitated-healing-for-teammates-of'],label:'Healing (allies / downed)'},
      {id:'caira.abilities.healing-burst.main.radius-of-meters',label:'Healing range'},
      {id:'caira.abilities.healing-burst.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Quantum Caira::item0.notes': [
      {id:'quantum-caira.abilities.proton-field.main.rate-of-fire-of',label:'Rate of fire'},
      {id:'quantum-caira.abilities.proton-field.proton-field-zone.damage-of-per-second',label:'Field damage per second'},
      {id:'quantum-caira.abilities.proton-field.main.ammo-capacity-of',label:'Ammo capacity'},
      {id:'quantum-caira.abilities.proton-field.main.reload-time-of-seconds',label:'Reload time'}
    ],
    'Quantum Caira::item1.notes': [
      {id:'quantum-caira.abilities.regeneration-field.main.normal-healing-for-teammates-of-per-second',label:'Healing per second'},
      {id:'quantum-caira.abilities.regeneration-field.main.incapacitated-healing-for-teammates-of-per-second',label:'Healing per second while incapacitated'},
      {id:'quantum-caira.abilities.regeneration-field.main.rate-of-fire-of',label:'Rate of fire'},
      {id:'quantum-caira.abilities.regeneration-field.main.radius-of-meters',label:'Field radius'},
      {id:'quantum-caira.abilities.regeneration-field.main.area-lifetime-of-seconds',label:'Duration'},
      {id:'quantum-caira.abilities.regeneration-field.main.ammo-capacity-of',label:'Ammo capacity'},
      {id:'quantum-caira.abilities.regeneration-field.main.reload-time-of-seconds',label:'Reload time'}
    ],
    'Quantum Caira::item2.notes': [
      {id:'quantum-caira.abilities.neutron-barrier.main.effect-duration-of-seconds',label:'Effect duration'},
      {id:'quantum-caira.abilities.neutron-barrier.while-active.damage-reduction-of',label:'Damage reduction'},
      {id:'quantum-caira.abilities.neutron-barrier.main.cooldown-of-seconds',label:'Cooldown'},
      {id:'quantum-caira.abilities.neutron-barrier.main.radius-of-meters',label:'Barrier radius'}
    ],
    'Quantum Caira::item3.notes': [
      {ids:['quantum-caira.abilities.generyst-ii-field.on-allies.normal-healing-for-teammates-of-per-second','quantum-caira.abilities.generyst-ii-field.on-allies.incapacitated-healing-for-teammates-of-per-second','quantum-caira.abilities.generyst-ii-field.on-allies.incapacitated-healing-for-self-of-per-second'],label:'Healing (allies / downed / self)'},
      {id:'quantum-caira.abilities.generyst-ii-field.on-the-monster.damage-of-per-second',label:'Damage per second'},
      {id:'quantum-caira.abilities.generyst-ii-field.main.active-duration-of-seconds',label:'Duration'},
      {id:'quantum-caira.abilities.generyst-ii-field.main.cooldown-of-seconds',label:'Cooldown'},
      {id:'quantum-caira.abilities.generyst-ii-field.main.radius-of-meters',label:'Field radius'}
    ],
    'Slim::item1.notes': [
      {id:'slim.abilities.mutated-adrenal-gland.main.health-regeneration-of-per-second',label:'Health per second'},
      {ids:['slim.abilities.mutated-adrenal-gland.main.run-speed-bonus-of','slim.abilities.mutated-adrenal-gland.main.sprint-speed-bonus-of'],label:'Run / sprint speed bonus'},
      {id:'slim.abilities.mutated-adrenal-gland.main.jump-height-of',label:'Jump height'},
      {id:'slim.abilities.mutated-adrenal-gland.main.active-duration-of-seconds',label:'Duration'},
      {id:'slim.abilities.mutated-adrenal-gland.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Slim::item2.notes': [
      {ids:['slim.abilities.healing-drone.main.normal-healing-for-teammates-of-per-second','slim.abilities.healing-drone.main.incapacitated-healing-for-teammates-of-per-second'],label:'Healing per second (normal / incapacitated)'},
      {id:'slim.abilities.healing-drone.main.teleport-time-of-seconds',label:'Healing delay (teleport time)'},
      {id:'slim.abilities.healing-drone.main.destroy-damage-threshold-of',label:'Destroy damage threshold'}
    ],
    'Slim::item3.notes': [
      {ids:['slim.abilities.heal-burst.main.normal-healing-for-teammates-of','slim.abilities.heal-burst.main.incapacitated-healing-for-teammates-of','slim.abilities.heal-burst.main.normal-healing-for-self-of'],label:'Healing (allies / downed / self)'},
      {id:'slim.abilities.heal-burst.main.radius-of-meters',label:'Healing range'},
      {id:'slim.abilities.heal-burst.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Bucket::item0.notes': [
      {id:'bucket.abilities.guided-missile-launcher.main.damage-of-per-rocket',label:'Damage per rocket'},
      {id:'bucket.abilities.guided-missile-launcher.main.ammo-capacity-of',label:'Ammo capacity'},
      {id:'bucket.abilities.guided-missile-launcher.main.rate-of-fire-of',label:'Rate of fire'},
      {id:'bucket.abilities.guided-missile-launcher.main.reload-time-of-seconds',label:'Reload time'}
    ],
    'Bucket::item1.notes': [
      {id:'bucket.abilities.sentry-guns.sentry-gun.health-of',label:'Sentry health'},
      {id:'bucket.abilities.sentry-guns.sentry-gun.damage-of-per-bullet',label:'Damage per bullet'},
      {id:'bucket.abilities.sentry-guns.sentry-gun.activation-time-of-seconds',label:'Arm time'},
      {id:'bucket.abilities.sentry-guns.sentry-gun.engage-distance-of-meters',label:'Engage / disengage range'},
      {id:'bucket.abilities.sentry-guns.sentry-gun.rate-of-fire-of',label:'Rate of fire (shots/min)',calculate:'multiply-constant',factor:60}
    ],
    'Bucket::item2.notes': [
      {ids:['bucket.abilities.mechanized-recharge.main.rate-of-fire-of','bucket.abilities.mechanized-recharge.main.reload-speed-of','bucket.abilities.mechanized-recharge.main.weapon-swap-speed-of'],label:'Weapon bonuses (fire rate / reload / swap)'},
      {id:'bucket.abilities.mechanized-recharge.main.effect-duration-of-seconds',label:'Duration'},
      {id:'bucket.abilities.mechanized-recharge.main.radius-of-meters',label:'Range'},
      {id:'bucket.abilities.mechanized-recharge.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Cabot::item0.notes': [
      {ids:['cabot.abilities.rail-cannon.bullet.damage-of','cabot.abilities.rail-cannon.explosion.blast-damage-of'],label:'Damage (direct / explosion)'},
      {id:'cabot.abilities.rail-cannon.main.ammo-capacity-of',label:'Ammo capacity'},
      {id:'cabot.abilities.rail-cannon.main.rate-of-fire-of',label:'Rate of fire'},
      {id:'cabot.abilities.rail-cannon.main.reload-time-of-seconds',label:'Reload time'}
    ],
    'Cabot::item1.notes': [
      {id:'cabot.abilities.damage-amplifier.main.damage-per-energy-of',label:'Damage per energy'},
      {value:'75%',label:'Damage increase'},
      {id:'cabot.abilities.damage-amplifier.main.range-of-meters',label:'Range'},
      {id:'cabot.abilities.damage-amplifier.main.reload-time-of-seconds',label:'Recharge time'},
      {id:'cabot.abilities.damage-amplifier.main.ammo-capacity-of',label:'Ammo capacity'}
    ],
    'Cabot::item2.notes': [
      {id:'cabot.abilities.dust-tagging.main.highlight-duration-of-seconds',label:'Highlight duration'},
      {id:'cabot.abilities.dust-tagging.dust-tag-cloud.duration-of-seconds',label:'Cloud duration'},
      {id:'cabot.abilities.dust-tagging.dust-tag-cloud.radius-of-meters',label:'Cloud radius'},
      {id:'cabot.abilities.dust-tagging.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Cabot::item3.notes': [
      {ids:['cabot.abilities.shield-burst.main.shield-of-for-teammates','cabot.abilities.shield-burst.main.shield-of-for-self'],label:'Shield (allies / self)'},
      {ids:['cabot.abilities.shield-burst.main.shield-decay-of-per-second-for-teammates','cabot.abilities.shield-burst.main.shield-decay-of-per-second-for-self'],label:'Shield decay per second (allies / self)'},
      {id:'cabot.abilities.shield-burst.main.radius-of-meters',label:'Range'},
      {id:'cabot.abilities.shield-burst.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Battle Cabot::item0.notes': [
      {id:'battle-cabot.abilities.photon-cannon.main.damage-of',label:'Damage'},
      {id:'battle-cabot.abilities.photon-cannon.main.ammo-capacity-of',label:'Ammo capacity'},
      {id:'battle-cabot.abilities.photon-cannon.main.reload-time-of-seconds',label:'Reload time'},
      {id:'battle-cabot.abilities.photon-cannon.main.rate-of-fire-of',label:'Rate of fire'}
    ],
    'Battle Cabot::item1.notes': [
      {id:'battle-cabot.abilities.solar-blast.main.damage-of',label:'Damage'},
      {id:'battle-cabot.abilities.solar-blast.main.strike-delay-of-seconds',label:'Strike delay'},
      {id:'battle-cabot.abilities.solar-blast.main.cooldown-of-seconds',label:'Cooldown'},
      {id:'battle-cabot.abilities.solar-blast.main.explosion-radius-of-meters-full-damage-within-meters',label:'Explosion radius (m, outer / full damage)'}
    ],
    'Battle Cabot::item2.notes': [
      {id:'battle-cabot.abilities.orbital-concealment.main.cloud-duration-of-seconds',label:'Cloud duration'},
      {id:'battle-cabot.abilities.orbital-concealment.main.cloak-duration-of-seconds',label:'Cloak duration'},
      {id:'battle-cabot.abilities.orbital-concealment.main.cloud-radius-of-meters',label:'Cloud radius'},
      {ids:['battle-cabot.abilities.orbital-concealment.main.run-speed-bonus-of','battle-cabot.abilities.orbital-concealment.main.sprint-speed-bonus-of'],label:'Run / sprint speed bonus'},
      {id:'battle-cabot.abilities.orbital-concealment.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Sunny::item0.notes': [
      {id:'sunny.abilities.mininuke-grenade-launcher.main.damage-of',label:'Damage'},
      {id:'sunny.abilities.mininuke-grenade-launcher.main.ammo-capacity-of',label:'Ammo capacity'},
      {id:'sunny.abilities.mininuke-grenade-launcher.main.reload-time-of-seconds',label:'Reload time'}
    ],
    'Sunny::item1.notes': [
      {id:'sunny.abilities.jetpack-booster.jetpack-boost.dodge-thrust-of',label:'Dodge thrust increase'},
      {ids:['sunny.abilities.jetpack-booster.main.reload-time-of-seconds','sunny.abilities.jetpack-booster.main.reload-delay-of-seconds-when-fully-emptied'],label:'Reload time (refill / delay)'},
      {id:'sunny.abilities.jetpack-booster.main.ammo-capacity-of',label:'Ammo capacity'}
    ],
    'Kala::item0.notes': [
      {ids:['kala.abilities.siren-missiles.unarmed.damage-of','kala.abilities.siren-missiles.armed.damage-of'],label:'Damage (unarmed / armed)'},
      {id:'kala.abilities.siren-missiles.main.ammo-capacity-of',label:'Ammo capacity'},
      {id:'kala.abilities.siren-missiles.main.reload-time-of-seconds',label:'Reload time'},
      {id:'kala.abilities.siren-missiles.unarmed-armed.arm-time-of-seconds',label:'Arm time'}
    ],
    'Kala::item2.notes': [
      {id:'kala.abilities.teleport-pads.main.teleporter-pad-health-of',label:'Teleporter health'},
      {id:'kala.abilities.teleport-pads.main.arm-time-of-seconds',label:'Arm time'},
      {id:'kala.abilities.teleport-pads.main.rate-of-fire-of',label:'Reload delay'},
      {id:'kala.abilities.teleport-pads.main.cooldown-of-seconds-before-a-used-teleporter-pad-comes-back-onlin',label:'Destination cooldown'}
    ],
    'Maggie::item1.notes': [
      {id:'maggie.abilities.harpoon-traps.main.harpoon-trap-health-of',label:'Trap health'},
      {id:'maggie.abilities.harpoon-traps.main.maximum-of-harpoon-traps-in-the-world',label:'Maximum traps deployed'},
      {id:'maggie.abilities.harpoon-traps.main.climb-speed-reduction-of-while-tethered',label:'Climb speed reduction'},
      {id:'maggie.abilities.harpoon-traps.main.reload-time-of-seconds',label:'Reload time'},
      {id:'maggie.abilities.harpoon-traps.main.arm-time-of-seconds',label:'Arm time'},
      {id:'maggie.abilities.harpoon-traps.main.trigger-distance-of-meters',label:'Trigger distance'}
    ],
    'Maggie::item2.notes': [
      {id:'maggie.abilities.pet-trapjaw.main.health-of',label:'Daisy health'},
      {ids:['maggie.abilities.pet-trapjaw.speed-field.run-speed-of','maggie.abilities.pet-trapjaw.speed-field.sprint-speed-of'],label:'Daisy run / sprint speed increase'},
      {id:'maggie.abilities.pet-trapjaw.speed-field.field-radius-of-meters',label:'Speed boost range'}
    ],
    'Maggie::item3.notes': [
      {id:'maggie.abilities.planet-scanner.main.tracking-duration-of-seconds',label:'Tracking duration'},
      {id:'maggie.abilities.planet-scanner.main.recharge-time-of-seconds',label:'Cooldown'},
      {ids:['maggie.abilities.planet-scanner.main.run-speed-of-for-seconds-after-scanning','maggie.abilities.planet-scanner.main.sprint-speed-of-for-seconds-after-scanning'],calculate:'speed-pair',label:'Run / sprint speed bonus'},
      {id:'maggie.abilities.planet-scanner.main.dodge-thrust-bonus-of-for-seconds-after-scanning',label:'Dodge thrust bonus'}
    ],
    'Wasteland Maggie::item0.notes': [
      {id:'wasteland-maggie.abilities.burst-pistol.main.damage-of-per-bullet',label:'Damage per bullet'},
      {id:'wasteland-maggie.abilities.burst-pistol.burst-pistol-burn-dot.damage-of-per-second',label:'Burn damage per second'},
      {id:'wasteland-maggie.abilities.burst-pistol.burst-pistol-burn-dot.duration-of-seconds',label:'Burn duration'},
      {id:'wasteland-maggie.abilities.burst-pistol.main.ammo-capacity-of',label:'Ammo capacity'},
      {id:'wasteland-maggie.abilities.burst-pistol.main.rate-of-fire-of',label:'Rate of fire'},
      {id:'wasteland-maggie.abilities.burst-pistol.main.reload-time-of-seconds',label:'Reload time'}
    ],
    'Wasteland Maggie::item1.notes': [
      {id:'wasteland-maggie.abilities.flame-snare.main.reload-time-of-seconds',label:'Reload time'},
      {id:'wasteland-maggie.abilities.flame-snare.main.arm-time-of-seconds',label:'Arm time'},
      {id:'wasteland-maggie.abilities.flame-snare.flame-snare-burn-dot.climb-speed-reduction-of-while-tethered',label:'Climb speed reduction'},
      {id:'wasteland-maggie.abilities.flame-snare.flame-snare-burn-dot.damage-of-per-second',label:'Burn damage per second'}
    ],
    'Wasteland Maggie::item2.notes': [
      {id:'wasteland-maggie.abilities.combat-trapjaw.main.health-of',label:'Daisy health'},
      {id:'wasteland-maggie.abilities.combat-trapjaw.flamethrower.range-of-meters',label:'Flamethrower range'},
      {id:'wasteland-maggie.abilities.combat-trapjaw.combat-trapjaw-burn-dot.damage-of-per-second',label:'Burn damage per second'}
    ],
    'Wasteland Maggie::item3.notes': [
      {id:'wasteland-maggie.abilities.planet-scanner.main.tracking-duration-of-seconds',label:'Tracking duration'},
      {id:'wasteland-maggie.abilities.planet-scanner.main.recharge-time-of-seconds',label:'Cooldown'},
      {ids:['wasteland-maggie.abilities.planet-scanner.main.run-speed-of-for-seconds-after-scanning','wasteland-maggie.abilities.planet-scanner.main.sprint-speed-of-for-seconds-after-scanning'],calculate:'speed-pair',label:'Run / sprint speed bonus'},
      {id:'wasteland-maggie.abilities.planet-scanner.main.dodge-thrust-bonus-of-for-seconds-after-scanning',label:'Dodge thrust bonus'}
    ],
    'Griffin::item1.notes': [
      {id:'griffin.abilities.harpoon-gun.main.damage-of',label:'Damage'},
      {id:'griffin.abilities.harpoon-gun.main.tether-range-of-meters',label:'Tether range'},
      {id:'griffin.abilities.harpoon-gun.main.climb-speed-reduction-of-while-tethered',label:'Climb speed reduction'},
      {id:'griffin.abilities.harpoon-gun.main.reload-time-of-seconds',label:'Reload time'}
    ],
    'Griffin::item2.notes': [
      {id:'griffin.abilities.sound-spikes.detection-radius.running-meters',label:'Detection range while running'},
      {id:'griffin.abilities.sound-spikes.detection-radius.sneaking-meters',label:'Detection range while sneaking'},
      {id:'griffin.abilities.sound-spikes.main.sound-spike-health-of',label:'Sound Spike health'},
      {id:'griffin.abilities.sound-spikes.main.maximum-of-sound-spikes-in-the-world',label:'Maximum Sound Spikes'}
    ],
    'Griffin::item3.notes': [
      {id:'griffin.abilities.planet-scanner.main.tracking-duration-of-seconds',label:'Tracking duration'},
      {id:'griffin.abilities.planet-scanner.main.recharge-time-of-seconds',label:'Cooldown'},
      {ids:['griffin.abilities.planet-scanner.main.run-speed-of-for-seconds-after-scanning','griffin.abilities.planet-scanner.main.sprint-speed-of-for-seconds-after-scanning'],calculate:'speed-pair',label:'Run / sprint speed bonus'},
      {id:'griffin.abilities.planet-scanner.main.dodge-thrust-bonus-of-for-seconds-after-scanning',label:'Dodge thrust bonus'}
    ],
    'Electro Griffin::item0.notes': [
      {id:'electro-griffin.abilities.the-laser-storm.main.damage-of-per-bullet',label:'Damage per bullet'},
      {id:'electro-griffin.abilities.the-laser-storm.main.rate-of-fire-of',label:'Rate of fire'},
      {id:'electro-griffin.abilities.the-laser-storm.main.ammo-capacity-of',label:'Ammo capacity'},
      {id:'electro-griffin.abilities.the-laser-storm.main.reload-time-of-seconds',label:'Reload time'},
      {ids:['electro-griffin.abilities.the-laser-storm.slow.movement-speed-reduction-of','electro-griffin.abilities.the-laser-storm.slow.duration-of-seconds'],label:'Movement slow (reduction / duration)'}
    ],
    'Electro Griffin::item1.notes': [
      {id:'electro-griffin.abilities.the-final-lockdown.main.damage-of-per-second',label:'Damage per second'},
      {id:'electro-griffin.abilities.the-final-lockdown.main.tether-range-of-meters',label:'Tether range'},
      {id:'electro-griffin.abilities.the-final-lockdown.main.climb-speed-reduction-of',label:'Climb speed reduction'},
      {id:'electro-griffin.abilities.the-final-lockdown.main.reload-time-of-seconds',label:'Reload time'},
      {id:'electro-griffin.abilities.the-final-lockdown.main.tether-break-time-of-seconds',label:'Tether break time'}
    ],
    'Electro Griffin::item2.notes': [
      {id:'electro-griffin.abilities.sound-spikes.detection-radius.running-meters',label:'Detection range while running'},
      {id:'electro-griffin.abilities.sound-spikes.detection-radius.sneaking-meters',label:'Detection range while sneaking'},
      {id:'electro-griffin.abilities.sound-spikes.main.sound-spike-health-of',label:'Sound Spike health'},
      {id:'electro-griffin.abilities.sound-spikes.main.maximum-of-sound-spikes-in-the-world',label:'Maximum Sound Spikes'}
    ],
    'Electro Griffin::item3.notes': [
      {id:'electro-griffin.abilities.planet-scanner.main.tracking-duration-of-seconds',label:'Tracking duration'},
      {id:'electro-griffin.abilities.planet-scanner.main.recharge-time-of-seconds',label:'Cooldown'},
      {ids:['electro-griffin.abilities.planet-scanner.main.run-speed-of-for-seconds-after-scanning','electro-griffin.abilities.planet-scanner.main.sprint-speed-of-for-seconds-after-scanning'],calculate:'speed-pair',label:'Run / sprint speed bonus'},
      {id:'electro-griffin.abilities.planet-scanner.main.dodge-thrust-bonus-of-for-seconds-after-scanning',label:'Dodge thrust bonus'}
    ],
    'Abe::item1.notes': [
      {id:'abe.abilities.stasis-grenades.main.movement-speed-reduction-of',label:'Movement speed reduction'},
      {id:'abe.abilities.stasis-grenades.main.duration-of-seconds',label:'Duration'},
      {id:'abe.abilities.stasis-grenades.main.radius-of-meters',label:'Radius'},
      {id:'abe.abilities.stasis-grenades.main.maximum-of-stasis-grenades-in-the-world',label:'Maximum grenades deployed'}
    ],
    'Abe::item2.notes': [
      {id:'abe.abilities.tracking-dart-pistol.main.tracking-duration-of-seconds',label:'Tracking duration'},
      {id:'abe.abilities.tracking-dart-pistol.main.reload-time-of-seconds',label:'Reload time'},
      {id:'abe.abilities.tracking-dart-pistol.main.ammo-capacity-of',label:'Ammo capacity'}
    ],
    'Abe::item3.notes': [
      {id:'abe.abilities.planet-scanner.main.tracking-duration-of-seconds',label:'Tracking duration'},
      {id:'abe.abilities.planet-scanner.main.recharge-time-of-seconds',label:'Cooldown'},
      {ids:['abe.abilities.planet-scanner.main.run-speed-of-for-seconds-after-scanning','abe.abilities.planet-scanner.main.sprint-speed-of-for-seconds-after-scanning'],calculate:'speed-pair',label:'Run / sprint speed bonus'},
      {id:'abe.abilities.planet-scanner.main.dodge-thrust-bonus-of-for-seconds-after-scanning',label:'Dodge thrust bonus'}
    ],
    'Jack::item1.notes': [
      {id:'jack.abilities.repulsor.main.range-of-meters',label:'Range'},
      {id:'jack.abilities.repulsor.main.ammo-capacity-of',label:'Ammo capacity'},
      {id:'jack.abilities.repulsor.main.ammo-is-consumed-every-seconds-while-the-beam-is-effective',calculate:'rate',label:'Ammo consumed per second while effective'},
      {id:'jack.abilities.repulsor.main.activation-cost-of-ammo',label:'Ammo per activation'},
      {id:'jack.abilities.repulsor.main.reload-time-of-seconds',label:'Recharge time'}
    ],
    'Jack::item2.notes': [
      {id:'jack.abilities.survey-satellite.scan.scan-duration-of-seconds',label:'Scan duration'},
      {id:'jack.abilities.survey-satellite.scan.maximum-scan-radius-of-meters',label:'Maximum scan radius'},
      {id:'jack.abilities.survey-satellite.main.survey-satellite-health-of',label:'Satellite health'},
      {id:'jack.abilities.survey-satellite.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Jack::item3.notes': [
      {id:'jack.abilities.planet-scanner.main.tracking-duration-of-seconds',label:'Tracking duration'},
      {id:'jack.abilities.planet-scanner.main.recharge-time-of-seconds',label:'Cooldown'},
      {ids:['jack.abilities.planet-scanner.main.run-speed-of-for-seconds-after-scanning','jack.abilities.planet-scanner.main.sprint-speed-of-for-seconds-after-scanning'],calculate:'speed-pair',label:'Run / sprint speed bonus'},
      {id:'jack.abilities.planet-scanner.main.dodge-thrust-bonus-of-for-seconds-after-scanning',label:'Dodge thrust bonus'}
    ],
    'Kraken::item0.notes': [
      {id:'kraken.abilities.lightning-strike.main.damage-of',label:'Damage'},
      {id:'kraken.abilities.lightning-strike.main.minimum-radius-of-meters',label:'Radius'},
      {id:'kraken.abilities.lightning-strike.main.spawn-delay-of-seconds-before-charge-up',label:'Spawn delay'},
      {id:'kraken.abilities.lightning-strike.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Elder Kraken::item0.notes': [
      {id:'elder-kraken.abilities.lightning-strike.main.damage-of',label:'Damage'},
      {id:'elder-kraken.abilities.lightning-strike.main.minimum-radius-of-meters',label:'Radius'},
      {id:'elder-kraken.abilities.lightning-strike.main.charge-up-time-of-seconds',label:'Charge-up time'},
      {id:'elder-kraken.abilities.lightning-strike.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Elder Kraken::item1.notes': [
      {id:'elder-kraken.abilities.banshee-missile.main.damage-of',label:'Damage'},
      {id:'elder-kraken.abilities.banshee-missile.main.projectile-speed-of',label:'Projectile speed'},
      {id:'elder-kraken.abilities.banshee-missile.main.flight-duration-of-seconds',label:'Flight duration'},
      {id:'elder-kraken.abilities.banshee-missile.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Gorgon::item0.notes': [
      {id:'gorgon.abilities.web-snare.web-snare-dot.damage-of-per-second',label:'Damage per second'},
      {id:'gorgon.abilities.web-snare.web-snare-dot.duration-of-seconds',label:'Duration'},
      {id:'gorgon.abilities.web-snare.web-snare-dot.jetpack-thrust-reduction-of',label:'Jetpack thrust reduction'},
      {id:'gorgon.abilities.web-snare.main.effect-radius-of-meters',label:'Effect radius'}
    ],
    'Gorgon::item1.notes': [
      {id:'gorgon.abilities.spider-trap.spider-grab.grapple-damage-of-per-second',label:'Grapple damage per second'},
      {id:'gorgon.abilities.spider-trap.spider-grab.maximum-grapple-duration-of-seconds',label:'Maximum grapple duration'},
      {id:'gorgon.abilities.spider-trap.spider-grab.throw-range-of-meters',label:'Throw range'},
      {id:'gorgon.abilities.spider-trap.main.spider-trap-health-of',label:'Spider Trap health'}
    ],
    'Gorgon::item2.notes': [
      {ids:['gorgon.abilities.acid-spit.main.direct-damage-of-per-tick','gorgon.abilities.acid-spit.main.attack-tick-rate-of'],calculate:'per-tick',label:'Direct damage'},
      {id:'gorgon.abilities.acid-spit.main.spray-duration-of-seconds',label:'Spray duration'},
      {id:'gorgon.abilities.acid-spit.acid-pool-dot.damage-of-per-second',label:'Pool damage per second'},
      {id:'gorgon.abilities.acid-spit.acid-pool.lifetime-of-seconds',label:'Pool duration'}
    ],
    'Gorgon::item3.notes': [
      {id:'gorgon.abilities.mimic.main.explosion-damage-of',label:'Explosion damage'},
      {id:'gorgon.abilities.mimic.mimic-burn-dot.damage-of-per-second',label:'Mimic burn damage per second'},
      {id:'gorgon.abilities.mimic.mimic-burn-dot.duration-of-seconds',label:'Burn duration'},
      {id:'gorgon.abilities.mimic.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Glacial Behemoth::item0.notes': [
      {id:'glacial-behemoth.abilities.killing-frost.main-projectile.impact-damage-of',label:'Impact damage'},
      {id:'glacial-behemoth.abilities.killing-frost.frost.damage-of-per-second',label:'Frost AOE damage per second'},
      {id:'glacial-behemoth.abilities.killing-frost.frost.reload-speed-of',label:'Enemy speed penalties (reload / weapon swap / beam recharge)'},
      {id:'glacial-behemoth.abilities.killing-frost.frost.lifetime-of-seconds',label:'Frost duration'},
      {id:'glacial-behemoth.abilities.killing-frost.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Glacial Behemoth::item1.notes': [
      {id:'glacial-behemoth.abilities.ice-spear.main.damage-of',label:'Damage'},
      {ids:['glacial-behemoth.abilities.ice-spear.main.minimum-collision-radius-of','glacial-behemoth.abilities.ice-spear.main.maximum-collision-radius-of'],label:'Hitbox radius (minimum / maximum)'},
      {id:'glacial-behemoth.abilities.ice-spear.hunter-effect.effect-duration-of-seconds',label:'Movement-disabling effect duration'},
      {id:'glacial-behemoth.abilities.ice-spear.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Glacial Behemoth::item2.notes': [
      {id:'glacial-behemoth.abilities.deep-freeze.main.damage-of',label:'Damage'},
      {id:'glacial-behemoth.abilities.deep-freeze.main.frostbite-shatter-damage-of',label:'Frostbite shatter damage'},
      {id:'glacial-behemoth.abilities.deep-freeze.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Glacial Behemoth::item3.notes': [
      {id:'glacial-behemoth.abilities.frozen-monolith.main.monolith-health-of',label:'Monolith health'},
      {id:'glacial-behemoth.abilities.frozen-monolith.blizzard.damage-of-per-second',label:'Blizzard damage per second'},
      {id:'glacial-behemoth.abilities.frozen-monolith.blizzard.hunter-deployable-damage-of-per-second',label:'Hunter deployable damage'},
      {id:'glacial-behemoth.abilities.frozen-monolith.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Blitz Markov::item0.notes': [
      {ids:['blitz-markov.abilities.tesla-gun.blue-beam.damage-of-per-second','blitz-markov.abilities.tesla-gun.purple-beam.damage-of-per-second','blitz-markov.abilities.tesla-gun.red-beam.damage-of-per-second','blitz-markov.abilities.tesla-gun.gold-beam.damage-of-per-second'],label:'Damage per second',colors:['#3b82f6','#a855f7','#ef4444','#eab308'],stripRateUnit:true},
      {id:'blitz-markov.abilities.tesla-gun.main.ammo-capacity-of', label:'Ammo capacity'},
      {id:'blitz-markov.abilities.tesla-gun.main.reload-time-of-seconds', label:'Recharge time'},
      {id:'blitz-markov.abilities.tesla-gun.main.time-to-progress-through-each-beam-of-seconds', label:'Beam stage time'}
    ],
    'Blitz Markov::item2.notes': [
      {ids:['blitz-markov.abilities.tesla-mine.blue-mine.damage-of-per-explosion','blitz-markov.abilities.tesla-mine.purple-mine.damage-of-per-explosion','blitz-markov.abilities.tesla-mine.red-mine.damage-of-per-explosion','blitz-markov.abilities.tesla-mine.gold-mine.damage-of-per-explosion'],label:'Damage by mine stage',colors:['#3b82f6','#a855f7','#ef4444','#eab308']},
      {id:'blitz-markov.abilities.tesla-mine.blue-mine.trigger-radius-of-meters', label:'Trigger radius'},
      {id:'blitz-markov.abilities.tesla-mine.main.arm-time-of-seconds', label:'Arm time'}
    ],
    'Val::item0.notes': [
      {id:'val.abilities.armor-piercing-sniper-rifle.main.damage-of-per-bullet',label:'Damage per bullet'},
      {id:'val.abilities.armor-piercing-sniper-rifle.main.amplifies-the-damage-of-bullets-that-land-on-the-weak-point-by',label:'Weak point damage multiplier'},
      {id:'val.abilities.armor-piercing-sniper-rifle.main.reload-time-of-seconds',label:'Reload time'},
      {id:'val.abilities.armor-piercing-sniper-rifle.main.weak-point-duration-of-seconds',label:'Weak point duration'}
    ],
    'Val::item1.notes': [
      {ids:['val.abilities.medgun.main.normal-healing-for-teammates-of-per-second','val.abilities.medgun.main.incapacitated-healing-for-teammates-of-per-second'],label:'Healing (allies / downed)'},
      {id:'val.abilities.medgun.main.beam-range-of-meters',label:'Range'},
      {id:'val.abilities.medgun.main.ammo-capacity-of',label:'Ammo capacity'},
      {id:'val.abilities.medgun.main.reload-time-of-seconds',label:'Reload time'}
    ],
    'Val::item3.notes': [
      {ids:['val.abilities.healing-burst.main.normal-healing-for-teammates-of','val.abilities.healing-burst.main.incapacitated-healing-for-teammates-of','val.abilities.healing-burst.main.normal-healing-for-self-of'],label:'Healing (allies / downed / self)'},
      {id:'val.abilities.healing-burst.main.radius-of-meters',label:'Range'},
      {id:'val.abilities.healing-burst.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Rogue Val::item0.notes': [
      {id:'rogue-val.abilities.sniper-rifle.main.damage-of-per-bullet',label:'Damage per bullet'},
      {id:'rogue-val.abilities.sniper-rifle.main.rate-of-fire-of',label:'Rate of fire'},
      {id:'rogue-val.abilities.sniper-rifle.main.reload-time-of-seconds',label:'Reload time'},
      {id:'rogue-val.abilities.sniper-rifle.main.ammo-capacity-of',label:'Ammo capacity'}
    ],
    'Rogue Val::item1.notes': [
      {ids:['rogue-val.abilities.chain-medgun.heal-over-time.normal-healing-of-per-second-for-the-primary-target','rogue-val.abilities.chain-medgun.heal-over-time.normal-healing-of-per-second-for-chained-teammates'],label:'Normal healing (primary / chained)'},
      {ids:['rogue-val.abilities.chain-medgun.beam.main-beam-range-of-meters','rogue-val.abilities.chain-medgun.beam.chain-link-range-of-meters'],label:'Range (m, primary / chained)'},
      {id:'rogue-val.abilities.chain-medgun.ammo.reload-time-of-seconds',label:'Reload time'},
      {id:'rogue-val.abilities.chain-medgun.ammo.ammo-capacity-of',label:'Ammo capacity'}
    ],
    'Rogue Val::item2.notes': [
      {id:'rogue-val.abilities.poison-dart-gun.on-the-monster.damage-of-per-second',label:'Poison damage per second'},
      {id:'rogue-val.abilities.poison-dart-gun.weapon.effect-duration-of-seconds',label:'Duration'},
      {id:'rogue-val.abilities.poison-dart-gun.weapon.reload-time-of-seconds',label:'Reload time'},
      {id:'rogue-val.abilities.poison-dart-gun.weapon.ammo-capacity-of',label:'Ammo capacity'}
    ],
    'Rogue Val::item3.notes': [
      {ids:['rogue-val.abilities.healing-field.main.normal-healing-for-teammates-of-per-second','rogue-val.abilities.healing-field.main.incapacitated-healing-for-teammates-of-per-second'],label:'Healing (allies / downed)'},
      {id:'rogue-val.abilities.healing-field.main.radius-of-meters',label:'Field range'},
      {ids:['rogue-val.abilities.healing-field.main.activation-instant-self-heal-of','rogue-val.abilities.healing-field.main.activation-while-incapacitated-instant-self-heal-of'],label:'Self-healing on activation (standing / downed)'},
      {id:'rogue-val.abilities.healing-field.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Lazarus::item0.notes': [
      {id:'lazarus.abilities.silenced-sniper-rifle.main.damage-of-per-bullet',label:'Damage per bullet'},
      {id:'lazarus.abilities.silenced-sniper-rifle.main.rate-of-fire-of',label:'Rate of fire'},
      {id:'lazarus.abilities.silenced-sniper-rifle.main.amplifies-the-damage-of-bullets-that-land-on-the-weak-point-by',label:'Weak point damage multiplier'},
      {id:'lazarus.abilities.silenced-sniper-rifle.main.reload-time-of-seconds',label:'Reload time'},
    ],
    'Lazarus::item1.notes': [
      {id:'lazarus.abilities.lazarus-device.main.charge-up-time-of-seconds',label:'Charge-up time'},
      {id:'lazarus.abilities.lazarus-device.main.reload-time-of-seconds',label:'Cooldown'},
      {id:'lazarus.abilities.lazarus-device.main.range-of-meters',label:'Range'}
    ],
    'Lazarus::item2.notes': [
      {id:'lazarus.abilities.personal-cloak.main.duration-of-seconds',label:'Duration'},
      {id:'lazarus.abilities.personal-cloak.main.cooldown-of-seconds',label:'Cooldown'},
      {id:'lazarus.abilities.personal-cloak.main.health-regeneration-for-self-of-per-second-while-cloaked',label:'Self healing per second while cloaked'},
      {ids:['lazarus.abilities.personal-cloak.main.run-speed-bonus-of-while-cloaked','lazarus.abilities.personal-cloak.main.sprint-speed-bonus-of-while-cloaked'],label:'Run / sprint speed bonus'}
    ],
    'Lazarus::item3.notes': [
      {ids:['lazarus.abilities.healing-burst.main.normal-healing-for-teammates-of','lazarus.abilities.healing-burst.main.incapacitated-healing-for-teammates-of','lazarus.abilities.healing-burst.main.normal-healing-for-self-of'],label:'Healing (allies / downed / self)'},
      {id:'lazarus.abilities.healing-burst.main.radius-of-meters',label:'Range'},
      {id:'lazarus.abilities.healing-burst.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Emet::item0.notes': [
      {ids:['emet.abilities.replay-cannon.main.bullet-damage-of','emet.abilities.replay-cannon.main.homing-rocket-damage-of-per-rocket'],label:'Damage (bullet / homing rocket)'},
      {id:'emet.abilities.replay-cannon.main.ammo-capacity-of',label:'Ammo capacity'},
      {ids:['emet.abilities.replay-cannon.main.rate-of-fire-of','emet.abilities.replay-cannon.main.rate-of-fire-of-when-firing-straight'],label:'Rate of fire (homing / straight)'},
      {id:'emet.abilities.replay-cannon.main.reload-time-of-seconds',label:'Reload time'}
    ],
    'Emet::item1.notes': [
      {ids:['emet.abilities.healing-buoy.continuous-healing.normal-healing-for-teammates-of-per-second','emet.abilities.healing-buoy.continuous-healing.incapacitated-healing-for-teammates-of-per-second'],label:'Buoy healing (allies / downed)'},
      {ids:['emet.abilities.healing-buoy.healing-pulse-class-ability.normal-healing-for-teammates-of','emet.abilities.healing-buoy.healing-pulse-class-ability.incapacitated-healing-for-teammates-of','emet.abilities.healing-buoy.healing-pulse-class-ability.healing-for-self-of'],label:'Healing pulse (allies / downed / self)'},
      {id:'emet.abilities.healing-buoy.buoy.radius-of-meters',label:'Buoy range'},
      {id:'emet.abilities.healing-buoy.buoy.totem-health-of',label:'Buoy health'},
      {id:'emet.abilities.healing-buoy.buoy.throw-cooldown-of-seconds',label:'Throw cooldown'}
    ],
    'Emet::item2.notes': [
      {id:'emet.abilities.respawn-beacon.respawn.respawn-delay-of-seconds',label:'Respawn delay / cooldown'},
      {id:'emet.abilities.respawn-beacon.respawn.arm-time-of-seconds',label:'Arm time'},
      {id:'emet.abilities.respawn-beacon.beacon.health-of',label:'Beacon health'},
      {id:'emet.abilities.respawn-beacon.spawn-placement.spawn-search-distance-of-meters',label:'Spawn search distance'}
    ],
    'Emet::item3.notes': [
      {ids:['emet.abilities.healing-burst.main.normal-healing-for-teammates-of','emet.abilities.healing-burst.main.incapacitated-healing-for-teammates-of','emet.abilities.healing-burst.main.normal-healing-for-self-of'],label:'Healing (allies / downed / self)'},
      {id:'emet.abilities.healing-burst.main.radius-of-meters',label:'Range'},
      {id:'emet.abilities.healing-burst.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Paladin Parnell::item0.notes': [
      {ids:['paladin-parnell.abilities.mutagen-shotgun.main.damage-of-per-pellet','paladin-parnell.abilities.mutagen-shotgun.main.pellet-count-of-per-shot'],label:'Damage per pellet × pellets per shot'},
      {ids:['paladin-parnell.abilities.mutagen-shotgun.main.maximum-cooldown-reduction-of-seconds-per-shot','paladin-parnell.abilities.mutagen-shotgun.main.recharges-the-class-ability-by-seconds-per-leech'],label:'Heal Burst cooldown saved (max/shot, per leech)'},
      {id:'paladin-parnell.abilities.mutagen-shotgun.main.rate-of-fire-of',label:'Rate of fire'},
      {id:'paladin-parnell.abilities.mutagen-shotgun.main.ammo-capacity-of',label:'Ammo capacity'},
      {id:'paladin-parnell.abilities.mutagen-shotgun.main.reload-time-of-seconds',label:'Reload time'}
    ],
    'Paladin Parnell::item1.notes': [
      {ids:['paladin-parnell.abilities.generyst-rockets.main.normal-healing-for-teammates-of-per-rocket','paladin-parnell.abilities.generyst-rockets.main.incapacitated-healing-for-teammates-of-per-rocket','paladin-parnell.abilities.generyst-rockets.main.normal-healing-for-self-of-per-rocket'],label:'Healing (allies / downed / self)'},
      {id:'paladin-parnell.abilities.generyst-rockets.main.ammo-capacity-of',label:'Ammo capacity'},
      {id:'paladin-parnell.abilities.generyst-rockets.main.rate-of-fire-of',label:'Rate of fire'},
      {id:'paladin-parnell.abilities.generyst-rockets.main.reload-time-of-seconds',label:'Reload time'}
    ],
    'Paladin Parnell::item2.notes': [
      {id:'paladin-parnell.abilities.righteous-fury.on-activation.rate-of-fire-of',label:'Rate of fire bonus'},
      {id:'paladin-parnell.abilities.righteous-fury.on-activation.reload-speed-of',label:'Reload speed bonus'},
      {id:'paladin-parnell.abilities.righteous-fury.on-activation.damage-reduction-of',label:'Damage reduction'},
      {id:'paladin-parnell.abilities.righteous-fury.on-activation.jump-height-of',label:'Jump height bonus'},
      {id:'paladin-parnell.abilities.righteous-fury.main.active-duration-of-seconds',label:'Duration'},
      {id:'paladin-parnell.abilities.righteous-fury.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Paladin Parnell::item3.notes': [
      {ids:['paladin-parnell.abilities.heal-burst.main.normal-healing-for-self-of','paladin-parnell.abilities.heal-burst.main.incapacitated-healing-for-self-of'],label:'Self healing (normal / incapacitated)'},
      {id:'paladin-parnell.abilities.heal-burst.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Hank::item1.notes': [
      {id:'hank.abilities.shield-projector.main.range-of-meters',label:'Range'},
      {id:'hank.abilities.shield-projector.main.ammo-capacity-of',label:'Ammo capacity'},
      {ids:['hank.abilities.shield-projector.main.reload-time-of-seconds','hank.abilities.shield-projector.main.reload-delay-of-seconds-when-fully-emptied'],label:'Reload time (refill / delay)'}
    ],
    'Hank::item2.notes': [
      {ids:['hank.abilities.orbital-barrage.warning-phase.damage-of-per-rocket','hank.abilities.orbital-barrage.barrage-phase.damage-of-per-rocket'],label:'Damage per rocket (warning / barrage)'},
      {ids:['hank.abilities.orbital-barrage.warning-phase.rocket-count-of','hank.abilities.orbital-barrage.barrage-phase.rocket-count-of'],label:'Rockets (warning / barrage)'},
      {id:'hank.abilities.orbital-barrage.barrage-phase.explosion-radius-of-to-meters-per-rocket',label:'Explosion radius (m, per rocket)'},
      {id:'hank.abilities.orbital-barrage.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Hank::item3.notes': [
      {ids:['hank.abilities.shield-burst.main.shield-of-for-teammates','hank.abilities.shield-burst.main.shield-of-for-self'],label:'Shield (allies / self)'},
      {ids:['hank.abilities.shield-burst.main.shield-decay-of-per-second-for-teammates','hank.abilities.shield-burst.main.shield-decay-of-per-second-for-self'],label:'Shield decay per second (allies / self)'},
      {id:'hank.abilities.shield-burst.main.radius-of-meters',label:'Range'},
      {id:'hank.abilities.shield-burst.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Tech Sergeant Hank::item1.notes': [
      {id:'tech-sergeant-hank.abilities.shield-charger.shield-charge-rate.shield-of-per-second',label:'Shield per second'},
      {id:'tech-sergeant-hank.abilities.shield-charger.main.ammo-capacity-of',label:'Ammo capacity'},
      {ids:['tech-sergeant-hank.abilities.shield-charger.main.reload-time-of-seconds','tech-sergeant-hank.abilities.shield-charger.main.reload-delay-of-seconds-when-fully-emptied'],label:'Reload time (refill / delay)'}
    ],
    'Tech Sergeant Hank::item2.notes': [
      {id:'tech-sergeant-hank.abilities.orbital-drill.main.damage-of-per-second',label:'Beam damage per second'},
      {id:'tech-sergeant-hank.abilities.orbital-drill.tech-sergeant-burn-dot.damage-of-per-second',label:'Burn damage per second'},
      {id:'tech-sergeant-hank.abilities.orbital-drill.tech-sergeant-burn-dot.duration-of-seconds',label:'Burn duration'},
      {id:'tech-sergeant-hank.abilities.orbital-drill.main.lifetime-of-seconds',label:'Beam duration'},
      {id:'tech-sergeant-hank.abilities.orbital-drill.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Tech Sergeant Hank::item3.notes': [
      {id:'tech-sergeant-hank.abilities.shield-burst.main.shield-of-for-self-and-teammates',label:'Shield for allies and self'},
      {id:'tech-sergeant-hank.abilities.shield-burst.main.shield-decay-of-per-second-for-self-and-teammates',label:'Shield decay per second'},
      {id:'tech-sergeant-hank.abilities.shield-burst.main.radius-of-meters',label:'Range'},
      {id:'tech-sergeant-hank.abilities.shield-burst.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Markov::item0.notes': [
      {ids:['markov.abilities.lightning-gun.main.main-beam-damage-of-per-second','markov.abilities.lightning-gun.main.chain-beam-damage-of-per-second'],label:'Damage per second (main / chain)',stripRateUnit:true},
      {ids:['markov.abilities.lightning-gun.main.main-beam-range-of-meters','markov.abilities.lightning-gun.main.child-beam-range-of-meters'],label:'Beam range (main / chain)'},
      {id:'markov.abilities.lightning-gun.main.ammo-capacity-of',label:'Ammo capacity'},
      {id:'markov.abilities.lightning-gun.main.reload-time-of-seconds',label:'Recharge time'}
    ],
    'Markov::item1.notes': [
      {id:'markov.abilities.assault-rifle.main.damage-of-per-bullet',label:'Damage per bullet'},
      {id:'markov.abilities.assault-rifle.main.ammo-capacity-of',label:'Ammo capacity'},
      {id:'markov.abilities.assault-rifle.main.rate-of-fire-of',label:'Rate of fire'},
      {id:'markov.abilities.assault-rifle.main.reload-time-of-seconds',label:'Reload time'}
    ],
    'Markov::item2.notes': [
      {id:'markov.abilities.arc-mines.main.damage-of-per-explosion',label:'Damage'},
      {id:'markov.abilities.arc-mines.main.trigger-radius-of-meters',label:'Trigger radius'},
      {id:'markov.abilities.arc-mines.main.arc-mine-health-of',label:'Mine health'},
      {id:'markov.abilities.arc-mines.main.arm-time-of-seconds',label:'Arm time'}
    ],
    'Parnell::item0.notes': [
      {ids:['parnell.abilities.combat-shotgun.main.damage-of-per-pellet','parnell.abilities.combat-shotgun.main.pellet-count-of-per-shot'],label:'Damage per pellet × pellets per shot'},
      {id:'parnell.abilities.combat-shotgun.main.rate-of-fire-of',label:'Rate of fire'},
      {id:'parnell.abilities.combat-shotgun.main.ammo-capacity-of',label:'Ammo capacity'},
      {id:'parnell.abilities.combat-shotgun.main.reload-time-of-seconds',label:'Reload time'}
    ],
    'Parnell::item1.notes': [
      {id:'parnell.abilities.multifire-rocket-launcher.main.damage-of-per-rocket',label:'Damage per rocket'},
      {id:'parnell.abilities.multifire-rocket-launcher.main.rate-of-fire-of',label:'Rate of fire'},
      {id:'parnell.abilities.multifire-rocket-launcher.main.ammo-capacity-of',label:'Ammo capacity'},
      {id:'parnell.abilities.multifire-rocket-launcher.main.reload-time-of-seconds',label:'Reload time'}
    ],
    'Parnell::item2.notes': [
      {id:'parnell.abilities.super-soldier.on-activation.rate-of-fire-of',label:'Rate of fire bonus'},
      {ids:['parnell.abilities.super-soldier.on-activation.sprint-speed-of','parnell.abilities.super-soldier.on-activation.run-speed-of'],label:'Sprint / run speed bonus'},
      {id:'parnell.abilities.super-soldier.on-activation.reload-speed-of',label:'Reload speed bonus'},
      {id:'parnell.abilities.super-soldier.on-activation.jump-height-of',label:'Jump height bonus'},
      {id:'parnell.abilities.super-soldier.on-activation.deals-damage-of-to-himself-this-damage-is-not-lethal',label:'Self-damage on activation'},
      {id:'parnell.abilities.super-soldier.on-activation.self-damage-cannot-reduce-health-below',label:'Health floor after self-damage'},
      {id:'parnell.abilities.super-soldier.main.active-duration-of-seconds',label:'Duration'},
      {id:'parnell.abilities.super-soldier.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Torvald::item0.notes': [
      {ids:['torvald.abilities.autofire-shotgun.main.damage-of-per-pellet','torvald.abilities.autofire-shotgun.main.pellet-count-of-per-shot'],label:'Damage per pellet × pellets per shot'},
      {id:'torvald.abilities.autofire-shotgun.main.rate-of-fire-of',label:'Rate of fire'},
      {id:'torvald.abilities.autofire-shotgun.main.ammo-capacity-of',label:'Ammo capacity'},
      {id:'torvald.abilities.autofire-shotgun.main.reload-time-of-seconds',label:'Reload time'}
    ],
    'Torvald::item1.notes': [
      {id:'torvald.abilities.mortar-cannon.main.damage-of-per-mortar',label:'Damage per mortar'},
      {id:'torvald.abilities.mortar-cannon.main.rate-of-fire-of',label:'Rate of fire'},
      {id:'torvald.abilities.mortar-cannon.main.ammo-capacity-of',label:'Ammo capacity'},
      {id:'torvald.abilities.mortar-cannon.main.reload-time-of-seconds',label:'Reload time'}
    ],
    'Torvald::item2.notes': [
      {id:'torvald.abilities.shrapnel-grenade.weakspots.weakspots-amplify-damage-by',label:'Weak spot damage increase'},
      {id:'torvald.abilities.shrapnel-grenade.weakspots.applies-to-weakspots-on-the-monster',label:'Weak spot count'},
      {id:'torvald.abilities.shrapnel-grenade.weakspots.weakspot-duration-of-seconds',label:'Weak spot duration'}
    ],
    'Lennox::item0.notes': [
      {ids:['lennox.abilities.plasma-lance.other-inline-value.stack-x-deals-damage-stack-x-deals-damage-stack-x-deals-damage-st','lennox.abilities.plasma-lance.other-inline-value.stack-x-deals-damage-stack-x-deals-damage-stack-x-deals-damage-st.2','lennox.abilities.plasma-lance.other-inline-value.stack-x-deals-damage-stack-x-deals-damage-stack-x-deals-damage-st.3','lennox.abilities.plasma-lance.other-inline-value.stack-x-deals-damage-stack-x-deals-damage-stack-x-deals-damage-st.4'],label:'Damage by rank'},
      {id:'lennox.abilities.plasma-lance.main.range-of-meters',label:'Range'},
      {id:'lennox.abilities.plasma-lance.main.swing-time-of-seconds-on-hit',label:'Base swing time'},
      {id:'lennox.abilities.plasma-lance.main.combo-timer-of-seconds',label:'Combo timer'}
    ],
    'Lennox::item1.notes': [
      {id:'lennox.abilities.autocannon.main.damage-of-per-bullet',label:'Damage per bullet'},
      {id:'lennox.abilities.autocannon.main.ammo-capacity-of',label:'Ammo capacity'},
      {id:'lennox.abilities.autocannon.main.rate-of-fire-of',label:'Rate of fire'}
    ],
    'Lennox::item2.notes': [
      {id:'lennox.abilities.thunder-strike.main.reload-time-of-seconds',label:'Cooldown'},
      {id:'lennox.abilities.thunder-strike.landing.damage-of-upon-landing',label:'Landing damage'},
      {id:'lennox.abilities.thunder-strike.landing.radius-of-meters',label:'Impact radius'}
    ],
    'Hyde::item0.notes': [
      {ids:['hyde.abilities.flamethrower.direct-damage.damage-of-per-tick','hyde.abilities.flamethrower.direct-damage.attack-tick-rate-of'],calculate:'product',label:'Flamethrower direct damage per second'},
      {id:'hyde.abilities.flamethrower.flamethrower-burn-dot.damage-of-per-second',label:'Burn damage per second'},
      {id:'hyde.abilities.flamethrower.direct-damage.ammo-capacity-of',label:'Ammo capacity'},
      {id:'hyde.abilities.flamethrower.direct-damage.reload-time-of-seconds',label:'Reload time'}
    ],
    'Hyde::item1.notes': [
      {id:'hyde.abilities.minigun.main.damage-of-per-bullet',label:'Damage per bullet'},
      {id:'hyde.abilities.minigun.main.rate-of-fire-of',label:'Rate of fire'},
      {id:'hyde.abilities.minigun.main.ammo-capacity-of',label:'Ammo capacity'},
      {id:'hyde.abilities.minigun.main.reload-time-of-seconds',label:'Reload time'}
    ],
    'Hyde::item2.notes': [
      {id:'hyde.abilities.toxic-grenades.poison-cloud-dot.damage-of-per-second',label:'Cloud damage per second'},
      {id:'hyde.abilities.toxic-grenades.poison-cloud-dot.cloud-duration-of-seconds',label:'Cloud duration'},
      {id:'hyde.abilities.toxic-grenades.poison-cloud-dot.radius-of-meters',label:'Cloud radius'},
      {id:'hyde.abilities.toxic-grenades.main.reload-time-of-seconds',label:'Reload time'}
    ],
    'Wraith::item0.notes': [
      {id:'wraith.abilities.warp-blast.warp-blast-explosion.damage-of',label:'Damage'},
      {id:'wraith.abilities.warp-blast.main.range-of-meters',label:'Warp distance'},
      {id:'wraith.abilities.warp-blast.warp-blast-explosion.maximum-explosion-radius-of-meters',label:'Explosion Radius'},
      {id:'wraith.abilities.warp-blast.main.out-of-combat-cooldown-of-seconds',label:'Cooldown out of combat'},
      {id:'wraith.abilities.warp-blast.main.in-combat-cooldown-of-seconds',label:'Cooldown in combat'}
    ],
    'Wraith::item1.notes': [
      {id:'wraith.abilities.abduction.main.abduction-speed-of',label:'Abduction speed'},
      {id:'wraith.abilities.abduction.main.range-of-meters',label:'Range'},
      {id:'wraith.abilities.abduction.main.abduction-cast-delay-of-seconds',label:'Cast delay'},
      {id:'wraith.abilities.abduction.main.damage-of',label:'Damage'},
      {id:'wraith.abilities.abduction.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Wraith::item2.notes': [
      {id:'wraith.abilities.phantom.main.duration-of-seconds',label:'Duration'},
      {id:'wraith.abilities.phantom.main.decoy-health-of',label:'Decoy health'},
      {id:'wraith.abilities.phantom.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Wraith::item3.notes': [
      {ids:[
        'wraith.abilities.supernova.other-inline-value.while-inside-super-nova-wraith-s-melee-damage-per-swing-is-adjust',
        'wraith.abilities.supernova.other-inline-value.value',
        'wraith.abilities.supernova.other-inline-value.value.2',
        'wraith.abilities.supernova.other-inline-value.value.3'
      ],calculate:'melee-bonus-ranks',label:'Melee damage per swing'},
      {id:'wraith.abilities.supernova.main.max-hits-of',label:'Maximum hits'},
      {id:'wraith.abilities.supernova.super-nova-cloud.radius-of-meters',label:'Radius'},
      {id:'wraith.abilities.supernova.super-nova-cloud.duration-of-seconds',label:'Duration'},
      {id:'wraith.abilities.supernova.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Kraken::item2.notes': [
      {id:'kraken.abilities.aftershock.main.damage-of',label:'Damage'},
      {id:'kraken.abilities.aftershock.main.range-of-meters',label:'Range'},
      {id:'kraken.abilities.aftershock.main.charge-up-of-seconds',label:'Charge-up time'},
      {id:'kraken.abilities.aftershock.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Elder Kraken::item2.notes': [
      {id:'elder-kraken.abilities.chain-lightning.main.radius-of-meters',label:'Radius'},
      {id:'elder-kraken.abilities.chain-lightning.main.charge-duration-of-seconds',label:'Charge-up time'},
      {id:'elder-kraken.abilities.chain-lightning.main.chain-link-range-of-meters',label:'Chain range'},
      {id:'elder-kraken.abilities.chain-lightning.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Elder Kraken::item3.notes': [
      {id:'elder-kraken.abilities.death-spiral.main.damage-of-per-second',label:'Damage per second'},
      {id:'elder-kraken.abilities.death-spiral.main.duration-of-seconds',label:'Duration'},
      {id:'elder-kraken.abilities.death-spiral.main.radius-of-meters',label:'Radius'},
      {id:'elder-kraken.abilities.death-spiral.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Goliath::item1.notes': [
      {id:'goliath.abilities.leap-smash.main.damage-of',label:'Damage'},
      {id:'goliath.abilities.leap-smash.main.radius-of-meters',label:'Radius'},
      {id:'goliath.abilities.leap-smash.main.out-of-combat-cooldown-of-seconds',label:'Cooldown out of combat'},
      {id:'goliath.abilities.leap-smash.main.in-combat-cooldown-of-seconds',label:'Cooldown in combat'}
    ],
    'Goliath::item2.notes': [
      {id:'goliath.abilities.fire-breath.main.duration-of-seconds',label:'Duration'},
      {id:'goliath.abilities.fire-breath.direct-damage.damage-of-per-tick',label:'Direct damage per tick'},
      {id:'goliath.abilities.fire-breath.burn-goliath.damage-of-per-second',label:'Burn damage per second'},
      {id:'goliath.abilities.fire-breath.burn-goliath.duration-of-seconds',label:'Burn duration'},
      {id:'goliath.abilities.fire-breath.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Kraken::item1.notes': [
      {id:'kraken.abilities.banshee-mines.banshee-mine.damage-of',label:'Damage'},
      {id:'kraken.abilities.banshee-mines.banshee-mine.maximum-explosion-radius-of-meters',label:'Explosion radius'},
      {id:'kraken.abilities.banshee-mines.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Meteor Goliath::item1.notes': [
      {id:'meteor-goliath.abilities.leap-smash.main.damage-of',label:'Damage'},
      {id:'meteor-goliath.abilities.leap-smash.gold-glow-shockwaves-new.first-bonus-shockwave-damage-of',label:'First bonus shockwave damage'},
      {id:'meteor-goliath.abilities.leap-smash.gold-glow-shockwaves-new.second-bonus-shockwave-damage-of',label:'Second bonus shockwave damage'},
      {id:'meteor-goliath.abilities.leap-smash.gold-glow-shockwaves-new.third-bonus-shockwave-damage-of',label:'Third bonus shockwave damage'},
      {id:'meteor-goliath.abilities.leap-smash.goliath-meteor-burn-dot.damage-of-per-second',label:'Burn damage per second'},
      {id:'meteor-goliath.abilities.leap-smash.goliath-meteor-burn-dot.duration-of-seconds',label:'Burn duration'}
    ],
    'Meteor Goliath::item2.notes': [
      {id:'meteor-goliath.abilities.fire-breath.main.duration-of-seconds',label:'Duration'},
      {id:'meteor-goliath.abilities.fire-breath.direct-damage.direct-damage-of-per-tick',label:'Direct damage per tick'},
      {id:'meteor-goliath.abilities.fire-breath.goliath-meteor-burn-dot.damage-of-per-second',label:'Burn damage per second'},
      {id:'meteor-goliath.abilities.fire-breath.goliath-meteor-burn-dot.duration-of-seconds',label:'Burn duration'},
      {id:'meteor-goliath.abilities.fire-breath.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Behemoth::item1.notes': [
      {id:'behemoth.abilities.tongue-grab.main.range-of-meters',label:'Range'},
      {id:'behemoth.abilities.tongue-grab.main.damage-of',label:'Damage'},
      {ids:['behemoth.abilities.tongue-grab.main.minimum-collision-radius-of','behemoth.abilities.tongue-grab.main.maximum-collision-radius-of'],label:'Hitbox radius (minimum / maximum)'},
      {id:'behemoth.abilities.tongue-grab.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Behemoth::item2.notes': [
      {id:'behemoth.abilities.fissure.main.wave-speed-of',label:'Fissure speed'},
      {id:'behemoth.abilities.fissure.main.fissure-width-of-meters',label:'Fissure width'},
      {id:'behemoth.abilities.fissure.main.damage-of',label:'Damage'},
      {id:'behemoth.abilities.fissure.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Behemoth::item3.notes': [
      {id:'behemoth.abilities.rock-wall.main.wall-duration-of-seconds',label:'Wall duration'},
      {id:'behemoth.abilities.rock-wall.main.maximum-placement-distance-of-meters',label:'Maximum placement distance'},
      {id:'behemoth.abilities.rock-wall.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Blitz Markov::item1.notes': [
      {id:'blitz-markov.abilities.assault-rifle.main.damage-of-per-bullet',label:'Damage per bullet'},
      {id:'blitz-markov.abilities.assault-rifle.main.ammo-capacity-of',label:'Ammo capacity'},
      {id:'blitz-markov.abilities.assault-rifle.main.rate-of-fire-of',label:'Rate of fire'},
      {id:'blitz-markov.abilities.assault-rifle.main.reload-time-of-seconds',label:'Reload time'}
    ],
    'Renegade Abe::item1.notes': [
      {id:'renegade-abe.abilities.corrosive-grenades.main.damage-of-on-hit',label:'Impact damage'},
      {id:'renegade-abe.abilities.corrosive-grenades.corrosive-dot.damage-of-per-second',label:'Damage per second'},
      {id:'renegade-abe.abilities.corrosive-grenades.main.damage-output-reduction-of',label:'Damage output reduction'},
      {id:'renegade-abe.abilities.corrosive-grenades.main.duration-of-seconds',label:'Effect duration'},
      {id:'renegade-abe.abilities.corrosive-grenades.main.rate-of-fire-of',label:'Rate of fire'}
    ],
    'Renegade Abe::item2.notes': [
      {id:'renegade-abe.abilities.nerve-toxin-dart.main.damage-amplifier-of',label:'Damage amplification'},
      {id:'renegade-abe.abilities.nerve-toxin-dart.nerve-toxin-dot.damage-of-per-second',label:'Toxin damage per second'},
      {id:'renegade-abe.abilities.nerve-toxin-dart.main.duration-of-seconds',label:'Duration'},
      {id:'renegade-abe.abilities.nerve-toxin-dart.main.reload-time-of-seconds',label:'Reload time'},
      {id:'renegade-abe.abilities.nerve-toxin-dart.main.ammo-capacity-of',label:'Ammo capacity'}
    ],
    'Maggie::item0.notes': [
      {id:'maggie.abilities.machine-pistol.main.damage-of-per-bullet',label:'Damage per bullet'},
      {id:'maggie.abilities.machine-pistol.main.ammo-capacity-of',label:'Ammo capacity'},
      {id:'maggie.abilities.machine-pistol.main.rate-of-fire-of',label:'Rate of fire'},
      {id:'maggie.abilities.machine-pistol.main.reload-time-of-seconds',label:'Reload time'}
    ],
    'Griffin::item0.notes': [
      {id:'griffin.abilities.gauss-smg.main.damage-of-per-bullet',label:'Damage per bullet'},
      {id:'griffin.abilities.gauss-smg.main.ammo-capacity-of',label:'Ammo capacity'},
      {id:'griffin.abilities.gauss-smg.main.rate-of-fire-of',label:'Rate of fire'},
      {id:'griffin.abilities.gauss-smg.main.reload-time-of-seconds',label:'Reload time'}
    ],
    'Abe::item0.notes': [
      {ids:['abe.abilities.custom-shotgun.main.damage-of-per-pellet','abe.abilities.custom-shotgun.main.pellet-count-of-per-shot'],label:'Damage per pellet × pellets per shot'},
      {id:'abe.abilities.custom-shotgun.main.rate-of-fire-of',label:'Rate of fire'},
      {id:'abe.abilities.custom-shotgun.main.ammo-capacity-of',label:'Ammo capacity'},
      {id:'abe.abilities.custom-shotgun.main.reload-time-of-seconds',label:'Reload time'}
    ],
    'Crow::item0.notes': [
      {ids:['crow.abilities.kinetic-long-rifle.rapid-fire.damage-of-per-bullet','crow.abilities.kinetic-long-rifle.charged-shot.damage-of-per-bullet'],label:'Damage per bullet (uncharged / charged)'},
      {id:'crow.abilities.kinetic-long-rifle.main.rate-of-fire-of',label:'Rate of fire'},
      {id:'crow.abilities.kinetic-long-rifle.charged-shot.charge-up-time-of-second',label:'Charge-up time'}
    ],
    'Jack::item0.notes': [
      {id:'jack.abilities.dual-pistols.main.damage-of-per-bullet',label:'Damage per bullet'},
      {id:'jack.abilities.dual-pistols.main.rate-of-fire-of',label:'Rate of fire'},
      {id:'jack.abilities.dual-pistols.main.ammo-capacity-of',label:'Ammo capacity'},
      {id:'jack.abilities.dual-pistols.main.reload-time-of-seconds',label:'Reload time'}
    ],
    'Sunny::item2.notes': [
      {id:'sunny.abilities.shield-drone.main.deploy-time-of-seconds',label:'Deploy time'},
      {id:'sunny.abilities.shield-drone.main.charge-up-time-of-seconds',label:'Recharge start delay'},
      {id:'sunny.abilities.shield-drone.main.reload-time-of-seconds',label:'Recharge time'},
      {id:'sunny.abilities.shield-drone.main.shield-drone-health-of',label:'Drone health'},
      {id:'sunny.abilities.shield-drone.main.maximum-shield-energy-of',label:'Shield energy'},
      {id:'sunny.abilities.shield-drone.main.range-of-meters',label:'Shield range'}
    ],
    'Sunny::item3.notes': [
      {id:'sunny.abilities.shield-burst.main.shield-of-for-self-and-teammates',label:'Shield amount'},
      {id:'sunny.abilities.shield-burst.main.shield-decay-of-per-second-for-self-and-teammates',label:'Shield decay per second'},
      {id:'sunny.abilities.shield-burst.main.radius-of-meters',label:'Range'},
      {id:'sunny.abilities.shield-burst.main.cooldown-of-seconds',label:'Cooldown'}
    ],
    'Kala::item1.notes': [
      {id:'kala.abilities.armor-reducer.main.armor-reduction-of-per-second',label:'Armor reduction per second'},
      {id:'kala.abilities.armor-reducer.main.range-of-meters',label:'Range'},
      {id:'kala.abilities.armor-reducer.main.ammo-capacity-of',label:'Ammo capacity'},
      {id:'kala.abilities.armor-reducer.main.ammo-is-consumed-every-seconds',label:'Ammo consumption interval (s)'},
      {id:'kala.abilities.armor-reducer.main.reload-time-of-seconds',label:'Reload time'}
    ],
    'Kala::item3.notes': [
      {ids:['kala.abilities.shield-burst.main.shield-of-for-teammates','kala.abilities.shield-burst.main.shield-of-for-self'],label:'Shield (allies / self)'},
      {ids:['kala.abilities.shield-burst.main.shield-decay-of-per-second-for-teammates','kala.abilities.shield-burst.main.shield-decay-of-per-second-for-self'],label:'Shield decay per second (allies / self)'},
      {id:'kala.abilities.shield-burst.main.radius-of-meters',label:'Range'},
      {id:'kala.abilities.shield-burst.main.cooldown-of-seconds',label:'Cooldown'}
    ]
  };
  var compactRankUpgradeExclusions = {
    'Wraith::item0.notes': new Set([
      'wraith.abilities.warp-blast.warp-blast-explosion.minimum-explosion-radius-of-meters'
    ])
  };
  // The two Rock Throws use different primary compact stats. This changes
  // presentation only; the underlying detailed values remain untouched.
  var primaryMonsterDamageOverrides = {
    'Goliath::item0.notes': 'goliath.abilities.rock-throw.splash-damage.damage-of',
    'Meteor Goliath::item0.notes': 'meteor-goliath.abilities.rock-throw.direct-damage.damage-of',
    'Behemoth::item0.notes': 'behemoth.abilities.lava-bomb.main-projectile.impact-damage-of'
  };
  // Compact-only secondary stats, kept in a fixed order instead of relying
  // on the global priority ranking (which otherwise selects throw speed/tick frequency).
  var rockThrowCompactStats = {
    'Goliath::item0.notes': [
      {id:'goliath.abilities.rock-throw.direct-damage.damage-of',label:'Direct damage'},
      {id:'goliath.abilities.rock-throw.main.cooldown-of-seconds',label:'Cooldown'},
      {id:'goliath.abilities.rock-throw.splash-damage.maximum-radius-of-meters',label:'Splash radius'}
    ],
    'Meteor Goliath::item0.notes': [
      {id:'meteor-goliath.abilities.rock-throw.splash-damage.damage-of',label:'Splash damage'},
      {id:'meteor-goliath.abilities.rock-throw.main.cooldown-of-seconds',label:'Cooldown'},
      {id:'meteor-goliath.abilities.rock-throw.goliath-meteor-burn-dot.damage-of-per-second',
       durationId:'meteor-goliath.abilities.rock-throw.goliath-meteor-burn-dot.duration-of-seconds',
       burn:true,label:'Meteor Burn'}
    ],
    'Behemoth::item0.notes': [
      {id:'behemoth.abilities.lava-bomb.main.cooldown-of-seconds',label:'Cooldown'},
      {id:'behemoth.abilities.lava-bomb.main-projectile.explosion-radius-of-meters',label:'Explosion radius'},
      {id:'behemoth.abilities.lava-bomb.lava-field.field-radius-of-meters',label:'Lava field radius'},
      {id:'behemoth.abilities.lava-bomb.lava-field.field-duration-of-seconds',label:'Lava field duration'},
      {id:'behemoth.abilities.lava-bomb.lava-field.burn-damage-of-per-second',label:'Lava burn damage per second'}
    ]
  };
  // Other monster abilities retain the default primary-damage scoring.
  function isDamageLine(li){
    var slug=(li.getAttribute('data-stat')||'').split('.').pop().replace(/-/g,' ');
    return /\bdamage\b/i.test(slug);
  }
  function monsterDamageScore(li){
    var id=li.getAttribute('data-stat')||'';
    var group=id.split('.').slice(-2,-1)[0]||'';
    var slug=id.split('.').pop()||'';
    var score=0;
    if(li.querySelectorAll('.rank-val').length===3) score+=200;
    if(/^(main|direct-damage|main-projectile)$/.test(group)) score+=40;
    if(/(?:^|-)direct(?:-|$)|(?:^|-)impact(?:-|$)|(?:^|-)initial(?:-|$)/.test(slug)) score+=20;
    if(/(?:^|-)damage-of$/.test(slug)) score+=10;
    if(/splash|burn|dot|acid-pool|blizzard|frost|poison/.test(group)) score-=30;
    if(/per-second|per-tick/.test(slug)) score-=8;
    return score;
  }
  function setCompactValue(m,value,source){
    var target=m.value;
    var rankValues=source && source.querySelectorAll('.rank-val');
    var parts=String(value).split(/\s*\/\s*/);
    if(!rankValues || rankValues.length!==3 || parts.length!==3){target.textContent=value;return;}
    var buttons=source.closest('.char-item-col').querySelectorAll('.rank-btn');
    var selected=Array.from(buttons).findIndex(function(button){return button.classList.contains('active');});
    target.replaceChildren();
    parts.forEach(function(part,index){
      if(index) target.appendChild(document.createTextNode(' / '));
      var piece=document.createElement('span');piece.className='ability-rank-value';
      piece.textContent=part;
      if(selected>=0) piece.classList.add(index===selected?'is-selected':'is-unselected');
      target.appendChild(piece);
    });
  }
  function updateOne(m){
    if(m.constant!==undefined){m.value.textContent=m.constant;m.label.textContent=m.overrideLabel;return;}
    if(m.calculate==='melee-bonus-ranks' && m.sources){
      var baseDamage=formattedStat(m.sources[0]).value;
      var bonuses=m.sources.slice(1).map(function(source){
        var value=formattedStat(source).value.replace(/%$/,'');
        return value==='—'?'—':(/^[+−-]/.test(value)?value:'+'+value)+'%';
      });
      m.value.textContent=baseDamage==='—'||bonuses.includes('—')
        ? '—'
        : baseDamage+' ('+bonuses.join(' / ')+')';
      m.label.textContent=m.overrideLabel;return;
    }
    if(m.calculate==='product-groups' && m.sources){
      var sourceValues=m.sources.map(function(source){return formattedStat(source).value.split(/\s*\/\s*/).map(Number);});
      var rankCount=Math.max.apply(null,sourceValues.map(function(values){return values.length;}));
      setCompactValue(m,Array.from({length:rankCount},function(_,rank){
        return m.groups.map(function(group){var factors=group.map(function(index){var values=sourceValues[index];return values[values.length===1?0:rank];});return factors.every(Number.isFinite)?String(factors.reduce(function(total,n){return total*n;},1)):'—';}).join(' / ');
      }).join(' | '),m.sources[0]);
      m.label.textContent=m.overrideLabel;return;
    }
    if(m.calculate==='rate' && m.sources){
      var intervalValues=formattedStat(m.sources[0]).value.split(/\s*\/\s*/).map(function(value){return parseFloat(value);});
      var consumptionRate=intervalValues.length===2 && Number.isFinite(intervalValues[0]) && Number.isFinite(intervalValues[1]) && intervalValues[1]
        ? String(intervalValues[0]/intervalValues[1])+'/s' : '—';
      setCompactValue(m,consumptionRate,m.sources[0]);
      m.label.textContent=m.overrideLabel;return;
    }
    if(m.calculate==='speed-pair' && m.sources){
      m.value.textContent=m.sources.map(function(source){
        var parts=formattedStat(source).value.split(/\s*\/\s*/);
        if(parts.length!==2) return '—';
        var bonus=parts[0].replace(/%$/,'');
        var duration=parts[1].replace(/%$/,'');
        return bonus+'% for '+duration+'s';
      }).join(' / ');
      m.label.textContent=m.overrideLabel;return;
    }
    if(m.calculate==='multiply-constant' && m.source){
      var sourceValue=formattedStat(m.source).value;
      var scaledValue=sourceValue.split(/\s*\/\s*/).map(function(value){
        var amount=parseFloat(value);
        return Number.isFinite(amount)?String(amount*m.factor):'—';
      }).join(' / ');
      setCompactValue(m,scaledValue,m.source);
      m.label.textContent=m.overrideLabel;return;
    }
    if(m.calculate==='divide' && m.sources){
      var numerator=formattedStat(m.sources[0]).value.split(/\s*\/\s*/).map(function(value){return parseFloat(value.replace(/[^\d.+-]/g,''));});
      var denominator=formattedStat(m.sources[1]).value.split(/\s*\/\s*/).map(function(value){return parseFloat(value.replace(/[^\d.+-]/g,''));});
      setCompactValue(m,numerator.map(function(value,index){var rate=denominator[denominator.length===1?0:index];return Number.isFinite(value)&&Number.isFinite(rate)&&rate?String(value/rate):'—';}).join(' / '),m.sources[0]);
      m.label.textContent=m.overrideLabel;return;
    }
    if(m.calculate==='sum' && m.sources){
      var addends=m.sources.map(function(source){return formattedStat(source).value.split(/\s*\/\s*/).map(function(value){return parseFloat(value.replace(/[^\d.+-]/g,''));});});
      var length=Math.max.apply(null,addends.map(function(values){return values.length;}));
      setCompactValue(m,Array.from({length:length},function(_,i){var values=addends.map(function(source){return source[source.length===1?0:i];});return values.every(Number.isFinite)?String(values.reduce(function(total,value){return total+value;},0)):'—';}).join(' / '),m.sources[0]);
      m.label.textContent=m.overrideLabel;return;
    }
    if(m.calculate==='difference' && m.sources){
      var damages=m.sources.map(function(source){return parseFloat(formattedStat(source).value.replace(/[^\d.+-]/g,''));});
      var increases=damages.slice(1).map(function(value,index){return value-damages[index];});
      setCompactValue(m,increases.length&&increases.every(Number.isFinite)&&increases.every(function(value){return value===increases[0];})?String(increases[0]):increases.join(' / '),m.sources[0]);
      m.label.textContent=m.overrideLabel;return;
    }
    if(m.calculate==='product' && m.sources){
      var damageValues=formattedStat(m.sources[0]).value.split(/\s*\/\s*/);
      var tickRate=parseFloat(formattedStat(m.sources[1]).value);
      setCompactValue(m,damageValues.map(function(value){var amount=parseFloat(value);return Number.isFinite(amount)&&Number.isFinite(tickRate)?String(amount*tickRate):'—';}).join(' / '),m.sources[0]);
      m.label.textContent=m.overrideLabel;
      return;
    }
    if(m.calculate==='per-tick' && m.sources){
      var damagePerTick=formattedStat(m.sources[0]).value.split(/\s*\/\s*/);
      var ticksPerSecond=parseFloat(formattedStat(m.sources[1]).value);
      var tickInterval=Number.isFinite(ticksPerSecond)&&ticksPerSecond>0?String(Number((1/ticksPerSecond).toFixed(3)))+'s':'—';
      m.value.textContent=damagePerTick.map(function(damage){return damage+' every '+tickInterval;}).join(' / ');
      m.label.textContent=m.overrideLabel;return;
    }
    if(m.sources){
      var sourceValues=m.sources.map(function(source){
        var value=formattedStat(source).value;
        return m.stripRateUnit ? value.replace(/\/s\b/g,'') : value;
      });
      if(m.colors){
        m.value.replaceChildren();
        sourceValues.forEach(function(value,index){
          if(index){var separator=document.createElement('span');separator.className='ability-key-value-separator';separator.textContent=' / ';m.value.appendChild(separator);}
          var segment=document.createElement('span');segment.className='ability-key-value-segment';
          segment.style.color=m.colors[index]||'inherit';segment.textContent=value;m.value.appendChild(segment);
        });
      } else setCompactValue(m,sourceValues.join(' / '));
      m.label.textContent=m.overrideLabel;
      return;
    }
    if(m.burn){
      // The burn has two independent JSON-bound fields. Combine them only
      // for this compact card; neither update tick frequency nor static
      // values belong in the compact summary.
      var damage=formattedStat(m.source).value.replace(/\/s$/,'').trim();
      var duration=formattedStat(m.burn.duration).value.replace(/s$/,'').trim();
      m.label.textContent='Meteor Burn';
      m.value.textContent='Damage of '+damage+' per second for '+duration+' seconds';
      return;
    }
    var result=formattedStat(m.source);
    setCompactValue(m,result.value,m.source);
    m.label.textContent=m.overrideLabel || result.label;
  }
  function refreshRankUpgradeCards(){
    compactCards.forEach(function(card){
      var upgrades=[];
      var excluded=compactRankUpgradeExclusions[card.notes.getAttribute('data-eid')];
      card.notes.querySelectorAll('li[data-stat]').forEach(function(li){
        var statId=li.getAttribute('data-stat');
        if(card.primary.has(statId) || (excluded && excluded.has(statId))) return;
        var values=Array.from(li.querySelectorAll('.rank-val')).map(function(v){return v.textContent.trim();});
        if(!values.length){
          // Some legacy detail rows use plain 'rank 1 | rank 2 | rank 3' text
          // rather than rank-val spans. Only interpret explicit three-part rows.
          var plain=li.textContent.replace(/\(\s*(?:Stage|Rank)\s+1\s*\|\s*2\s*\|\s*3\s*\)/gi,'');
          var matches=plain.match(/([+−-]?\d[\d,]*(?:\.\d+)?%?)\s*\|\s*([+−-]?\d[\d,]*(?:\.\d+)?%?)\s*\|\s*([+−-]?\d[\d,]*(?:\.\d+)?%?)/);
          if(matches) values=matches.slice(1);
        }
        if(values.length!==3 || values.some(function(v){return !v || /[…—]/.test(v);}) || values.every(function(v){return v===values[0];})) return;
        var firstText=li.firstChild && li.firstChild.nodeType===3 ? li.firstChild.nodeValue : '';
        var label=firstText.replace(/\bof\s*$/i,'').replace(/[:\s]+$/,'').trim();
        if(!label) label=(li.getAttribute('data-stat')||'').split('.').pop().replace(/-/g,' ');
        upgrades.push({label:label, values:values.join(' / ')});
      });
      var host=card.block.querySelector('.ability-rank-upgrades');
      if(!upgrades.length){if(host) host.hidden=true;return;}
      if(!host){
        host=document.createElement('div');host.className='ability-rank-upgrades';
        var title=document.createElement('div');title.className='ability-rank-upgrades-title';title.textContent='Also changes by rank (1 / 2 / 3)';
        var list=document.createElement('div');list.className='ability-rank-upgrades-list';
        host.append(title,list);
        card.block.insertBefore(host,card.block.querySelector('.ability-show-details'));
      }
      host.hidden=false;
      var list=host.querySelector('.ability-rank-upgrades-list');list.replaceChildren();
      var rankButtons=card.notes.closest('.char-item-col').querySelectorAll('.rank-btn');
      var selectedRank=Array.from(rankButtons).findIndex(function(button){return button.classList.contains('active');});
      upgrades.forEach(function(u){
        var pill=document.createElement('div');pill.className='ability-rank-upgrade';
        pill.append(document.createTextNode(u.label+': '));
        var val=document.createElement('strong');
        u.values.split(/\s*\/\s*/).forEach(function(part,index){
          if(index) val.appendChild(document.createTextNode(' / '));
          var rankValue=document.createElement('span');rankValue.textContent=part;
          if(u.values.split(/\s*\/\s*/).length===3 && selectedRank>=0) rankValue.className=index===selectedRank?'is-selected':'is-unselected';
          val.appendChild(rankValue);
        });
        pill.appendChild(val);list.appendChild(pill);
      });
    });
  }
  // Chain Lightning's four target hits live in a detailed-view table,
  // rather than individual li[data-stat] rows. Mirror the existing cells
  // instead of inventing damage values or maintaining a second data source.
  var chainLightningCompactTables=[];
  function refreshChainLightningDamage(){
    chainLightningCompactTables.forEach(function(entry){
      var selected=Array.from(entry.col.querySelectorAll('.rank-btn')).findIndex(function(btn){
        return btn.classList.contains('active');
      });
      entry.cells.forEach(function(cell){
        var source=cell.source.textContent.trim();
        cell.value.textContent=source && !/[.…—]/.test(source) ? source : '—';
        cell.value.classList.toggle('is-selected',cell.rank===selected);
      });
      entry.headers.forEach(function(header,rank){
        header.classList.toggle('is-selected',rank===selected);
      });
    });
  }
  function refreshAbilityPreviews(){ compactSources.forEach(updateOne); refreshChainLightningDamage(); refreshRankUpgradeCards(); }
  window.refreshAbilityPreviews=refreshAbilityPreviews;
  function setAbilityView(mode){
    mode=mode==='detailed'?'detailed':'compact';
    document.body.dataset.abilityView=mode;
    document.querySelectorAll('[data-ability-mode]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.abilityMode===mode));});
    // The per-ability button stays visible in both views and flips its label, so
    // "View all stats" is never a one-way trip.
    document.querySelectorAll('.ability-show-details').forEach(function(b){
      var detailed=mode==='detailed';
      b.textContent=detailed?'\u2190 Compact view':'View all stats \u2192';
      b.setAttribute('aria-pressed',String(detailed));
      b.setAttribute('aria-label',(detailed?'Show compact stats for ':'View detailed stats for ')+(b.dataset.abilityName||'this ability'));
    });
    try {localStorage.setItem('evolve-ability-stat-view',mode);} catch(e) {}
    if(mode==='compact') refreshAbilityPreviews();
  }
  window.setAbilityView=setAbilityView;
  function setup(){
    var cols=document.querySelectorAll('#characters .char-card .char-item-col');
    cols.forEach(function(col){
      var notes=col.querySelector('.item-notes');
      if(!notes || col.querySelector('.ability-card-preview')) return;
      var block=document.createElement('div');block.className='ability-card-preview';
      var intro=document.createElement('p');intro.className='ability-blurb';
      intro.appendChild(firstLine(notes));
      if(!intro.textContent.trim()) intro.textContent='See the complete ability details.';
      block.appendChild(intro);
      var choices=Array.from(notes.querySelectorAll('li[data-stat]')).filter(function(li){return !li.closest('details') && !li.classList.contains('bucket-fire-rate-raw');});
      choices=choices.map(function(li,i){return {li:li,score:statRank(li,i),i:i};}).filter(function(x){return x.score>0;});
      choices.sort(function(a,b){return b.score-a.score;});
      choices=choices.slice(0,4);
      var curated=compactStatSelections[notes.getAttribute('data-eid')];
      if(curated){
        choices=curated.map(function(spec){
          if(spec.value!==undefined) return {constant:String(spec.value),overrideLabel:spec.label};
          var ids=spec.ids || [spec.id];
          var sources=ids.map(function(id){
            var source=Array.from(notes.querySelectorAll('[data-stat]')).find(function(candidate){
              return candidate.getAttribute('data-stat')===id;
            });
            if(!source) throw new Error('Missing curated ability stat row: '+id);
            return source;
          });
          return {li:sources[0],source:sources[0],sources:sources.length>1 || spec.calculate?sources:null,calculate:spec.calculate,factor:spec.factor,groups:spec.groups,colors:spec.colors,stripRateUnit:spec.stripRateUnit,overrideLabel:spec.label};
        });
      }
      // A monster ability can expose several damage rows (e.g. direct,
      // splash, burn). Show the best three-rank damage row once, displaying
      // stages 1/2/3 within the same tile; reserve other tiles for utility.
      var monsterDamage=null;
      if(col.closest('.char-card[data-class="monster"]') && !curated){
        var rankedDamage=Array.from(notes.querySelectorAll('li[data-stat]')).filter(function(li){
          return !li.closest('details') && !li.classList.contains('bucket-fire-rate-raw') &&
            isDamageLine(li) && li.querySelectorAll('.rank-val').length===3;
        });
        rankedDamage.sort(function(a,b){return monsterDamageScore(b)-monsterDamageScore(a);});
        if(rankedDamage.length){
          var preferredDamageId=primaryMonsterDamageOverrides[notes.getAttribute('data-eid')];
          monsterDamage=rankedDamage.find(function(li){
            return li.getAttribute('data-stat')===preferredDamageId;
          }) || rankedDamage[0];
          var utility=Array.from(notes.querySelectorAll('li[data-stat]')).filter(function(li){
            return !li.closest('details') && !li.classList.contains('bucket-fire-rate-raw') && !isDamageLine(li);
          }).map(function(li,i){return {li:li,score:statRank(li,i)};})
            .filter(function(x){return x.score>0;});
          utility.sort(function(a,b){return b.score-a.score;});
          choices=[{li:monsterDamage,
            overrideLabel:preferredDamageId && monsterDamage.getAttribute('data-stat')===preferredDamageId
              ? (notes.getAttribute('data-eid')==='Goliath::item0.notes' ? 'Splash damage'
                : notes.getAttribute('data-eid')==='Behemoth::item0.notes' ? 'Impact damage' : 'Direct damage')
              : undefined}].concat(utility.slice(0,3));
        }
      }
      // Fire Breath spread grows by rank, so it deserves a compact stat alongside
      // range and cooldown rather than being filtered out as a generic angle.
      if(notes.getAttribute('data-eid')==='Goliath::item2.notes' && monsterDamage){
        var spreadLine=notes.querySelector('li[data-stat="goliath.abilities.fire-breath.main.angle-of-degrees"]');
        if(spreadLine){
          var others=choices.slice(1).filter(function(x){return x.li!==spreadLine;});
          choices=[choices[0], {li:spreadLine,overrideLabel:'Flame spread (degrees)'}].concat(others.slice(0,2));
        }
      }
      var rockSpecs=rockThrowCompactStats[notes.getAttribute('data-eid')];
      if(rockSpecs && monsterDamage){
        function rockStat(id){
          var li=notes.querySelector('li[data-stat="'+id+'"]');
          if(!li) throw new Error('Missing Rock Throw compact stat: '+id);
          return li;
        }
        choices=[choices[0]].concat(rockSpecs.map(function(spec){
          return {li:rockStat(spec.id),overrideLabel:spec.label,
            burn:spec.burn ? {duration:rockStat(spec.durationId)} : null};
        }));
      }
      if(healingBurstCompactEids.has(notes.getAttribute('data-eid'))){
        choices=choices.filter(function(choice){
          var sources=choice.sources || (choice.li ? [choice.li] : []);
          var labels=[choice.overrideLabel||''].concat(sources.map(function(source){return source.textContent;})).join(' ');
          return !/\bduration\b/i.test(labels);
        });
      }
      compactCards.push({notes:notes,block:block,primary:new Set(choices.flatMap(function(x){
        return (x.li ? [x.li.getAttribute('data-stat')] : []).concat(x.sources ? x.sources.slice(1).map(function(source){return source.getAttribute('data-stat');}) : [],x.burn ? [x.burn.duration.getAttribute('data-stat')] : []);
      }))});
      if(choices.length){
        var subtitle=document.createElement('div');subtitle.className='ability-key-label';subtitle.textContent='Key stats';block.appendChild(subtitle);
        var grid=document.createElement('div');grid.className='ability-key-stats';
        choices.forEach(function(choice){
          var tile=document.createElement('div');tile.className='ability-key-stat';
          var label=document.createElement('span');label.className='ability-key-desc';
          var val=document.createElement('span');val.className='ability-key-value';
          if(choice.burn){
            tile.classList.add('ability-key-stat--burn');
            tile.append(label,val);
          } else {
            tile.append(val,label);
          }
          grid.appendChild(tile);
          if(choice.colors) val.classList.add('ability-key-value--colored');
          if(choice.stripRateUnit) val.classList.add('ability-key-value--paired');
          compactSources.push({source:choice.li,sources:choice.sources,value:val,label:label,overrideLabel:choice.overrideLabel,burn:choice.burn,constant:choice.constant,factor:choice.factor,colors:choice.colors,stripRateUnit:choice.stripRateUnit});
        });
        block.appendChild(grid);
      }
      if(notes.getAttribute('data-eid')==='Elder Kraken::item2.notes'){
        var sourceRows=Array.from(notes.querySelectorAll('tr[data-stat^="elder-kraken.abilities.chain-lightning.table-values.target"]'));
        if(sourceRows.length===4){
          var damagePanel=document.createElement('div');damagePanel.className='ability-chain-damage';
          var damageTitle=document.createElement('div');damageTitle.className='ability-chain-damage-title';
          damageTitle.textContent='Link Damage';damagePanel.appendChild(damageTitle);
          var damageTable=document.createElement('table');damageTable.className='ability-chain-damage-table';
          damageTable.setAttribute('aria-label','Chain Lightning damage by target and rank');
          var damageHead=document.createElement('thead');var headRow=document.createElement('tr');
          var targetHeading=document.createElement('th');targetHeading.scope='col';targetHeading.textContent='Target';headRow.appendChild(targetHeading);
          var headers=[];
          for(var r=0;r<3;r++){
            var rankHeading=document.createElement('th');rankHeading.scope='col';rankHeading.textContent='Rank '+(r+1);
            headRow.appendChild(rankHeading);headers.push(rankHeading);
          }
          damageHead.appendChild(headRow);damageTable.appendChild(damageHead);
          var damageBody=document.createElement('tbody');var cells=[];
          sourceRows.forEach(function(sourceRow,i){
            var tr=document.createElement('tr');var th=document.createElement('th');th.scope='row';th.textContent='Target '+(i+1);tr.appendChild(th);
            for(var rank=0;rank<3;rank++){
              var sourceCell=sourceRow.querySelector('.ek-col-'+rank);
              if(!sourceCell) throw new Error('Missing Chain Lightning rank '+(rank+1)+' for target '+(i+1));
              var td=document.createElement('td');td.textContent='—';tr.appendChild(td);
              cells.push({source:sourceCell,value:td,rank:rank});
            }
            damageBody.appendChild(tr);
          });
          damageTable.appendChild(damageBody);damagePanel.appendChild(damageTable);block.appendChild(damagePanel);
          chainLightningCompactTables.push({col:col,cells:cells,headers:headers});
        }
      }
      var abilityName=col.querySelector('.item-name')?.textContent.trim()||'this ability';
      var btn=document.createElement('button');btn.type='button';btn.className='ability-show-details';btn.textContent='View all stats \u2192';
      btn.dataset.abilityName=abilityName;
      btn.setAttribute('aria-label','View detailed stats for '+abilityName);
      btn.addEventListener('click',function(){
        setAbilityView(document.body.dataset.abilityView==='detailed'?'compact':'detailed');
      });
      block.appendChild(btn);
      notes.parentNode.insertBefore(block,notes);
    });
    var viewTrigger=document.getElementById('ability-view-trigger');
    var viewPanel=document.getElementById('ability-view-panel');
    var viewDock=document.getElementById('ability-view-dock');
    function closeViewPanel(restoreFocus){
      if(!viewPanel || viewPanel.hidden) return;
      viewPanel.hidden=true;
      viewTrigger.setAttribute('aria-expanded','false');
      if(restoreFocus) viewTrigger.focus();
    }
    if(viewTrigger && viewPanel){
      viewTrigger.addEventListener('click',function(){
        var willOpen=viewPanel.hidden;
        viewPanel.hidden=!willOpen;
        viewTrigger.setAttribute('aria-expanded',String(willOpen));
        if(willOpen){
          var selected=viewPanel.querySelector('[aria-pressed="true"]');
          (selected||viewPanel.querySelector('button'))?.focus();
        }
      });
      document.addEventListener('pointerdown',function(evt){
        if(!viewPanel.hidden && !viewDock.contains(evt.target)) closeViewPanel(false);
      });
      document.addEventListener('keydown',function(evt){
        if(evt.key==='Escape' && !viewPanel.hidden){
          evt.preventDefault();
          closeViewPanel(true);
        }
      });
    }
    document.querySelectorAll('[data-ability-mode]').forEach(function(b){
      b.addEventListener('click',function(){
        setAbilityView(b.dataset.abilityMode);
        closeViewPanel(true);
      });
    });
    var wanted='compact';try{wanted=localStorage.getItem('evolve-ability-stat-view')||'compact';}catch(e){}
    setAbilityView(wanted);
    document.body.classList.add('ability-view-ready');
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',setup);
  else setup();
})();
