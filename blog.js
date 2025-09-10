const KEY='bloom_blog';
let posts=JSON.parse(localStorage.getItem(KEY)||'[]');

const postsGrid=document.getElementById('postsGrid');
const modal=document.getElementById('modal');
const newPostBtn=document.getElementById('newPostBtn');
const cancelPost=document.getElementById('cancelPost');
const savePost=document.getElementById('savePost');
const modalTitle=document.getElementById('modalTitle');
const postTitle=document.getElementById('postTitle');
const postContent=document.getElementById('postContent');
let editingId=null;

function render(){
  postsGrid.innerHTML='';
  if(posts.length===0){
    postsGrid.innerHTML='<div class="no-posts">No posts yet 🌸</div>';
    return;
  }
  posts.forEach(p=>{
    const el=document.createElement('article');
    el.className='card';
    el.innerHTML=`
      <h3>${p.title}</h3>
      <p>${p.content.slice(0,150)}${p.content.length>150?'...':''}</p>
      <div class="meta">
        <span>${new Date(p.created).toLocaleString()}</span>
        <div class="actions">
          <button class="btn ghost" onclick="editPost('${p.id}')">Edit</button>
          <button class="btn" onclick="deletePost('${p.id}')">Delete</button>
        </div>
      </div>`;
    postsGrid.appendChild(el);
  });
}
function save(){localStorage.setItem(KEY,JSON.stringify(posts));render();}
function openModal(edit=false){modalTitle.textContent=edit?'Edit Post':'New Post';modal.classList.remove('hidden')}
function closeModal(){modal.classList.add('hidden');postTitle.value='';postContent.value='';editingId=null;}

newPostBtn.onclick=()=>openModal(false);
cancelPost.onclick=()=>closeModal();
savePost.onclick=()=>{
  const title=postTitle.value.trim();const content=postContent.value.trim();
  if(!title||!content){alert('Fill both fields');return;}
  if(editingId){posts=posts.map(p=>p.id===editingId?{...p,title,content}:p)}
  else{posts.unshift({id:Date.now().toString(),title,content,created:Date.now()})}
  save();closeModal();
}
window.editPost=id=>{
  const p=posts.find(x=>x.id===id);if(!p)return;
  editingId=id;postTitle.value=p.title;postContent.value=p.content;openModal(true);
}
window.deletePost=id=>{
  if(!confirm('Delete this post?'))return;
  posts=posts.filter(p=>p.id!==id);save();
}

render();
