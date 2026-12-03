import {supabase,run} from './supabase.js';
export const db={products:[],users:[],orders:[],reviews:[],visits:[],carts:{},favorites:{},audit:[],session:null,categories:[],report:null};
export const uid=()=>crypto.randomUUID();
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1).replaceAll('_',' ');
export async function refresh(){
 const {data,error}=await supabase.auth.getSession();if(error)throw error;
 const u=data.session?.user;const profile=u?await run(supabase.from('profiles').select('*').eq('id',u.id).single()):null;
 db.session=profile?.active?{id:u.id,email:u.email,name:profile.full_name,role:profile.role}:null;
 const admin=db.session?.role==='admin';
 const [cats,products,reviews]=await Promise.all([run(supabase.from('categories').select('*')),run(supabase.from('products').select('*')),run(supabase.from('reviews').select('id,display_name,rating,comment,visible,created_at').order('created_at',{ascending:false}))]);
 db.categories=cats;db.products=products.map(p=>({id:p.id,name:p.name,category:cats.find(c=>c.id===p.category_id)?.name,category_id:p.category_id,sku:p.sku,price:Number(p.price),tax:Number(p.tax_rate),stock:p.stock,min:p.min_stock,tracked:p.track_inventory,active:p.active,method:p.track_inventory?'Push':'Pull',description:p.description,spec:p.specifications?.detalle||'',image:p.image_url}));
 db.reviews=reviews.map(r=>({id:r.id,name:r.display_name,stars:r.rating,comment:r.comment,hidden:!r.visible,date:r.created_at}));
 db.users=[];db.orders=[];db.visits=[];db.audit=[];db.carts={};db.favorites={};db.report=null;
 if(!db.session)return;
 const own=t=>{let q=supabase.from(t).select('*');return admin?q:q.eq('user_id',u.id)};
 const [users,cart,fav,orders,visits,payments,items]=await Promise.all([run(supabase.from('profiles').select('id,full_name,email,role')),run(supabase.from('cart_items').select('*').eq('user_id',u.id)),run(supabase.from('favorites').select('*').eq('user_id',u.id)),run(own('orders')),run(own('appointments')),run(supabase.from('payments').select('*')),run(supabase.from('order_items').select('*'))]);
 const email=id=>users.find(x=>x.id===id)?.email||'Cliente';db.users=users.filter(x=>x.role==='cliente').map(x=>({name:x.full_name,email:x.email}));
 db.carts[u.email]=cart.map(x=>({id:x.product_id,qty:x.quantity}));db.favorites[u.email]=fav.map(x=>x.product_id);
 db.orders=orders.map(o=>({id:o.id,folio:o.folio,email:email(o.user_id),total:Number(o.total),method:cap(o.payment_method),status:cap(o.status),date:o.created_at,deliveredAt:o.delivered_at,items:items.filter(i=>i.order_id===o.id).map(i=>({id:i.product_id,name:i.product_name,qty:i.quantity,category:db.products.find(p=>p.id===i.product_id)?.category})),payments:payments.filter(p=>p.order_id===o.id).map(p=>({amount:Number(p.amount),date:p.paid_at}))}));
 db.visits=visits.map(v=>({id:v.id,email:email(v.user_id),day:v.appointment_date,time:v.appointment_time,reason:v.subject,status:cap(v.status)}));
 if(admin){let now=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Mexico_City',year:'numeric',month:'2-digit'}).formatToParts(new Date());let year=Number(now.find(x=>x.type==='year').value),month=Number(now.find(x=>x.type==='month').value);db.report=await run(supabase.rpc('monthly_report',{p_year:year,p_month:month}));db.audit=(await run(supabase.from('audit_logs').select('*').order('created_at',{ascending:false}).limit(100))).map(a=>({date:a.created_at,user:email(a.user_id),action:a.action+' '+a.entity}));}
}
