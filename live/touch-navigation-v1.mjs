export function installHorizontalSongSwipe({root,windowTarget=globalThis.window,onNavigate,isBlocked=()=>false,threshold=48,axisRatio=1.35,clickGuardMs=500}={}){
 if(!root?.addEventListener||!windowTarget?.addEventListener||typeof onNavigate!=="function")return()=>{};
 let pointer=null,suppressClick=false,clickTimer=null;
 const clearGuard=()=>{if(clickTimer!==null)clearTimeout(clickTimer);clickTimer=null;suppressClick=false;};
 const onDown=e=>{if(pointer){pointer=null;return;}if(e.isPrimary===false||(e.pointerType==="mouse"&&e.button!==0)||isBlocked(e.target))return;pointer={id:e.pointerId,x:e.clientX,y:e.clientY};};
 const onUp=e=>{if(!pointer||pointer.id!==e.pointerId)return;const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;pointer=null;const x=Math.abs(dx),y=Math.abs(dy);if(x<threshold||x<axisRatio*y)return;suppressClick=true;if(clickTimer!==null)clearTimeout(clickTimer);clickTimer=setTimeout(clearGuard,clickGuardMs);onNavigate(dx<0?1:-1);};
 const onClick=e=>{if(!suppressClick||e.detail===0)return;e.preventDefault?.();e.stopImmediatePropagation?.();clearGuard();};
 const onCancel=()=>{pointer=null;};
 const onBlur=()=>{onCancel();clearGuard();};
 root.addEventListener("pointerdown",onDown);root.addEventListener("click",onClick,true);
 windowTarget.addEventListener("pointerup",onUp);windowTarget.addEventListener("pointercancel",onCancel);windowTarget.addEventListener("blur",onBlur);
 return()=>{root.removeEventListener?.("pointerdown",onDown);root.removeEventListener?.("click",onClick,true);windowTarget.removeEventListener?.("pointerup",onUp);windowTarget.removeEventListener?.("pointercancel",onCancel);windowTarget.removeEventListener?.("blur",onBlur);onCancel();clearGuard();};
}
