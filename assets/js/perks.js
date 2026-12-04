function togglePerkRole(role){
  var panel=document.getElementById('perks-panel-'+role);
  if(!panel)return;
  ['monster','hunter'].forEach(function(r){
    var p=document.getElementById('perks-panel-'+r);
    var b=document.querySelector('.perks-toggle.sec-'+r);
    var open=r===role;
    if(p) p.classList.toggle('expanded',open);
    if(b) b.setAttribute('aria-expanded',open?'true':'false');
  });
  var bar=document.getElementById('perk-tierbar');
  if(bar) bar.hidden=false;
}
function selectPerkTier(tier){
  document.getElementById('systems-perks').dataset.tier=tier;
  document.querySelectorAll('.perk-tierbtn').forEach(function(b){
    b.classList.toggle('active',b.dataset.tier===tier);
  });
}

var perkSearchRestoreState=null;
function searchPerks(query){
  var root=document.getElementById('systems-perks');
  var status=document.getElementById('perk-search-status');
  if(!root || !status)return;

  var searchText=String(query||'').trim();
  var searching=searchText.length>0;
  var panels=Array.from(root.querySelectorAll('.perks-panel'));
  var tierbar=document.getElementById('perk-tierbar');

  if(searching && !perkSearchRestoreState){
    perkSearchRestoreState={
      openRoles:panels.filter(function(panel){return panel.classList.contains('expanded');})
        .map(function(panel){return panel.id;}),
      tier:root.dataset.tier,
      tierbarHidden:tierbar ? tierbar.hidden : false
    };
  }

  var terms=searchText.toLowerCase().split(/\s+/).filter(Boolean);
  var resultCount=0;
  panels.forEach(function(panel){
    var hasMatches=false;
    panel.querySelectorAll('.perk-card').forEach(function(card){
      var content=card.textContent.toLowerCase();
      var matches=!searching || terms.every(function(term){return content.includes(term);});
      card.hidden=!matches;
      if(matches){hasMatches=true;resultCount++;}
    });

    var heading=panel.querySelector('.perk-search-role');
    if(!heading){
      heading=document.createElement('h3');
      heading.className='perk-search-role';
      heading.textContent=panel.getAttribute('aria-label')||'Perks';
      var inner=panel.querySelector('.perks-panel-inner');
      if(inner)inner.insertBefore(heading,inner.firstChild);
    }
    heading.hidden=!searching || !hasMatches;
    if(searching)panel.classList.toggle('expanded',hasMatches);

    var role=panel.classList.contains('sec-monster')?'monster':'hunter';
    var toggle=document.querySelector('.perks-toggle.sec-'+role);
    if(searching && toggle)toggle.setAttribute('aria-expanded',hasMatches?'true':'false');
  });

  root.querySelectorAll('.perk-tier').forEach(function(tier){
    var hasMatches=!!tier.querySelector('.perk-card:not([hidden])');
    tier.hidden=searching && !hasMatches;
    var heading=tier.querySelector('.perk-tier-head');
    if(heading)heading.hidden=searching && !hasMatches;
  });

  if(searching){
    root.dataset.perkSearchActive='true';
    if(tierbar)tierbar.hidden=true;
    status.hidden=false;
    status.textContent=resultCount
      ? resultCount+' perk'+(resultCount===1?'':'s')+' found'
      : 'No perks found for "'+searchText+'".';
    return;
  }

  delete root.dataset.perkSearchActive;
  if(perkSearchRestoreState){
    var restore=perkSearchRestoreState;
    perkSearchRestoreState=null;
    if(restore.tier)root.dataset.tier=restore.tier;
    panels.forEach(function(panel){
      var open=restore.openRoles.indexOf(panel.id)!==-1;
      panel.classList.toggle('expanded',open);
      var role=panel.classList.contains('sec-monster')?'monster':'hunter';
      var toggle=document.querySelector('.perks-toggle.sec-'+role);
      if(toggle)toggle.setAttribute('aria-expanded',open?'true':'false');
    });
    if(tierbar)tierbar.hidden=restore.tierbarHidden;
  }
  status.hidden=true;
  status.textContent='';
}
