const clips = [
  ['browse','A single bite',2715813613,'Watch the deer’s nose in the first second. It reaches into the tree and eats a single 6.25 cm leaf voxel.'],
  ['nature','The meadow',3744885251,'Eight sun conures circle above six grazing deer. In these six seconds, the deer remove nine plant voxels.'],
  ['hunt','The chase',1270969192,'A fox closes in on four meerkats. Watch the group scatter as the fox catches one of them.'],
  ['flock','On the wing',3744885251,'Follow the gaps between the eight conures as they bank. Each bird steers and beats its wings independently.'],
  ['school','Below the surface',44,'Seven koi turn through the flooded valley. Watch the fish at the edges steer around one another.'],
  ['herd','At pasture',3744885251,'Six deer graze in the flower field. Watch how each animal looks around between bites.'],
  ['expedition','Forest clearing',68,'This expedition starts among deer and conures. The seed determines the landscape and the groups that live here.'],
  ['1637181014','A close escape',1637181014,'A fox pursues three meerkats at the edge of the grassland. All three are still on the move when the film ends.'],
  ['4048844075','Open country',4048844075,'A herd feeds on open grassland. Compare the space between animals here and under the trees.'],
  ['986504528','Coastal flight',986504528,'Conures fly above a coastal forest. Watch how the flock holds together as it turns.'],
  ['ecosystem','Four habitats',null,'A closer look at grazing, pursuit, flight and schooling in the creature simulator. The red ring marks a disturbance.']
];
const byId = id => document.getElementById(id);
const film = byId('film');
const playlist = byId('playlist');
const number = n => String(n).padStart(2,'0');
let current = -1;
const links = clips.map(([slug,title,seed]) => {
  const a = document.createElement('a');
  a.href = '#' + slug;
  const img = document.createElement('img');
  img.src = slug+'.jpg';
  img.alt = '';
  const text = document.createElement('span');
  text.textContent = title;
  const info = document.createElement('span');
  info.className = 'duration';
  info.textContent = !seed ? 'Lab · 0:28' : String(seed) === slug || slug === 'expedition' ? 'Expedition · 0:06' : 'Earth · 0:06';
  text.append(info);
  a.append(img,text);
  playlist.append(a);
  return a;
});
function select() {
  const index = Math.max(0,clips.findIndex(([slug]) => slug === location.hash.slice(1)));
  if(index===current) return;
  const [slug,title,seed,caption] = clips[index];
  if(current>=0) links[current].removeAttribute('aria-current');
  links[index].setAttribute('aria-current','true');
  current = index;
  document.title = title+' · Wildlife films · MicroVoxel';
  byId('title').textContent = title;
  byId('seed').textContent = seed ? 'Seed '+seed : 'Creature simulator';
  byId('caption').textContent = caption;
  byId('count').textContent = number(index+1)+' / '+number(clips.length);
  byId('direct').href = slug+'.mp4';
  byId('detail').hidden = slug !== 'browse';
  film.setAttribute('aria-label',title);
  if(film.getAttribute('src')!==slug+'.mp4'){
    film.poster = slug+'.jpg';
    film.src = slug+'.mp4';
  }
  film.play().catch(()=>{ /* Use the native play button if autoplay is blocked. */ });
  const r = links[index].getBoundingClientRect(), box = playlist.getBoundingClientRect();
  if(r.top<box.top || r.bottom>box.bottom) playlist.scrollTop += r.top-box.top;
  if(r.left<box.left || r.right>box.right) playlist.scrollLeft += r.left-box.left;
}
byId('slow').onclick = () => {
  film.defaultPlaybackRate = film.playbackRate === 0.5 ? 1 : 0.5;
  film.playbackRate = film.defaultPlaybackRate;
};
film.onratechange = () => byId('slow').setAttribute('aria-pressed',String(film.playbackRate === 0.5));
byId('prev').onclick = () => links[(current+clips.length-1)%clips.length].click();
byId('next').onclick = () => links[(current+1)%clips.length].click();
window.addEventListener('hashchange',select);
select();
