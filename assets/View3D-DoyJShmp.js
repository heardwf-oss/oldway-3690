import{c as e,d as t,o as n,s as r}from"./planStore-COdyvpE5.js";import{Y as i}from"./solveProject-DKrUNAMF.js";import{z as a}from"./autoSizeSync-DdzlIGoL.js";import{f as o,h as s,m as c,p as l}from"./store-D93Ir_zV.js";import{n as u,r as d,t as f}from"./sizes-BziC3cUi.js";import{n as p}from"./selectors-B8GgT0mZ.js";import{a as m,n as h}from"./index-BGF9Yq1z.js";import{A as g,B as _,C as v,D as y,E as b,F as x,G as S,H as ee,I as te,J as C,K as ne,L as re,M as w,N as ie,O as T,P as ae,R as oe,S as E,T as D,U as se,V as ce,W as le,X as O,Y as k,_ as A,a as ue,b as j,c as de,d as fe,f as pe,g as me,h as he,i as ge,j as _e,k as M,l as ve,m as ye,n as N,o as be,p as xe,q as P,r as Se,s as Ce,t as we,u as Te,v as Ee,w as De,x as F,y as Oe,z as ke}from"./BufferGeometryUtils-BFR6iT0Y.js";var I=t(e(),1),Ae={type:`change`},je={type:`start`},Me={type:`end`},Ne=new re,Pe=new ae,Fe=Math.cos(70*b.DEG2RAD),L=new C,R=2*Math.PI,z={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ie=1e-6,Le=class extends pe{constructor(e,t=null){super(e,t),this.state=z.NONE,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:D.ROTATE,MIDDLE:D.DOLLY,RIGHT:D.PAN},this.touches={ONE:S.ROTATE,TWO:S.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new te,this._lastTargetPosition=new C,this._quat=new te().setFromUnitVectors(e.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new le,this._sphericalDelta=new le,this._scale=1,this._panOffset=new C,this._rotateStart=new P,this._rotateEnd=new P,this._rotateDelta=new P,this._panStart=new P,this._panEnd=new P,this._panDelta=new P,this._dollyStart=new P,this._dollyEnd=new P,this._dollyDelta=new P,this._dollyDirection=new C,this._mouse=new P,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ze.bind(this),this._onPointerDown=Re.bind(this),this._onPointerUp=Be.bind(this),this._onContextMenu=qe.bind(this),this._onMouseWheel=Ue.bind(this),this._onKeyDown=We.bind(this),this._onTouchStart=Ge.bind(this),this._onTouchMove=Ke.bind(this),this._onMouseDown=Ve.bind(this),this._onMouseMove=He.bind(this),this._interceptControlDown=Je.bind(this),this._interceptControlUp=Ye.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=z.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ae),this.update(),this.state=z.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;L.copy(t).sub(this.target),L.applyQuaternion(this._quat),this._spherical.setFromVector3(L),this.autoRotate&&this.state===z.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=R:n>Math.PI&&(n-=R),r<-Math.PI?r+=R:r>Math.PI&&(r-=R),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(L.setFromSpherical(this._spherical),L.applyQuaternion(this._quatInverse),t.copy(this.target).add(L),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=L.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new C(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new C(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=L.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(Ne.origin.copy(this.object.position),Ne.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ne.direction))<Fe?this.object.lookAt(this.target):(Pe.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ne.intersectPlane(Pe,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>Ie||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ie||this._lastTargetPosition.distanceToSquared(this.target)>Ie?(this.dispatchEvent(Ae),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?R/60/60*this.autoRotateSpeed:R/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){L.setFromMatrixColumn(t,0),L.multiplyScalar(-e),this._panOffset.add(L)}_panUp(e,t){this.screenSpacePanning===!0?L.setFromMatrixColumn(t,1):(L.setFromMatrixColumn(t,0),L.crossVectors(this.object.up,L)),L.multiplyScalar(e),this._panOffset.add(L)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;L.copy(r).sub(this.target);let i=L.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(R*this._rotateDelta.x/t.clientHeight),this._rotateUp(R*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(R*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-R*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(R*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-R*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(R*this._rotateDelta.x/t.clientHeight),this._rotateUp(R*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new P,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Re(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function ze(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function Be(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(Me),this.state=z.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function Ve(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case D.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=z.DOLLY;break;case D.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=z.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=z.ROTATE}break;case D.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=z.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=z.PAN}break;default:this.state=z.NONE}this.state!==z.NONE&&this.dispatchEvent(je)}function He(e){switch(this.state){case z.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case z.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case z.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function Ue(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===z.NONE&&(e.preventDefault(),this.dispatchEvent(je),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Me))}function We(e){this.enabled!==!1&&this._handleKeyDown(e)}function Ge(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case S.ROTATE:if(this.enableRotate===!1){this.state=z.NONE;break}this._handleTouchStartRotate(e),this.state=z.TOUCH_ROTATE;break;case S.PAN:if(this.enablePan===!1){this.state=z.NONE;break}this._handleTouchStartPan(e),this.state=z.TOUCH_PAN;break;default:this.state=z.NONE}break;case 2:switch(this.touches.TWO){case S.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=z.TOUCH_DOLLY_PAN;break;case S.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=z.TOUCH_DOLLY_ROTATE;break;default:this.state=z.NONE}break;default:this.state=z.NONE}this.state!==z.NONE&&this.dispatchEvent(je)}function Ke(e){switch(this._trackPointer(e),this.state){case z.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case z.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case z.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case z.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=z.NONE}}function qe(e){this.enabled!==!1&&e.preventDefault()}function Je(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function Ye(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var Xe=new be,Ze=new C,Qe=class extends Oe{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new A([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new A([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new j(t,6,1);return this.setAttribute(`instanceStart`,new F(n,3,0)),this.setAttribute(`instanceEnd`,new F(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new j(t,6,1);return this.setAttribute(`instanceColorStart`,new F(n,3,0)),this.setAttribute(`instanceColorEnd`,new F(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new O(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new be);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Xe.setFromBufferAttribute(t),this.boundingBox.union(Xe))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new se),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)Ze.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(Ze)),Ze.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(Ze));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}};Se.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new P},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},N.line={uniforms:ne.merge([Se.common,Se.fog,Se.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var $e=class extends _{constructor(e){super({type:`LineMaterial`,uniforms:ne.clone(N.line.uniforms),vertexShader:N.line.vertexShader,fragmentShader:N.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return`WORLD_UNITS`in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return`USE_DASH`in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return`USE_ALPHA_TO_COVERAGE`in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE=``:delete this.defines.USE_ALPHA_TO_COVERAGE)}},et=new k,tt=new C,nt=new C,B=new k,V=new k,H=new k,rt=new C,it=new y,U=new E,at=new C,ot=new be,st=new se,W=new k,G,K;function ct(e,t,n){return W.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),W.multiplyScalar(1/W.w),W.x=K/n.width,W.y=K/n.height,W.applyMatrix4(e.projectionMatrixInverse),W.multiplyScalar(1/W.w),Math.abs(Math.max(W.x,W.y))}function lt(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){U.start.fromBufferAttribute(i,r),U.end.fromBufferAttribute(a,r),U.applyMatrix4(n);let o=new C,s=new C;G.distanceSqToSegment(U.start,U.end,s,o),s.distanceTo(o)<K*.5&&t.push({point:s,pointOnLine:o,distance:G.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}function ut(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,c=o.attributes.instanceEnd,l=Math.min(o.instanceCount,s.count),u=-t.near;G.at(1,H),H.w=1,H.applyMatrix4(t.matrixWorldInverse),H.applyMatrix4(r),H.multiplyScalar(1/H.w),H.x*=i.x/2,H.y*=i.y/2,H.z=0,rt.copy(H),it.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,o=l;t<o;t++){if(B.fromBufferAttribute(s,t),V.fromBufferAttribute(c,t),B.w=1,V.w=1,B.applyMatrix4(it),V.applyMatrix4(it),B.z>u&&V.z>u)continue;if(B.z>u){let e=B.z-V.z,t=(B.z-u)/e;B.lerp(V,t)}else if(V.z>u){let e=V.z-B.z,t=(V.z-u)/e;V.lerp(B,t)}B.applyMatrix4(r),V.applyMatrix4(r),B.multiplyScalar(1/B.w),V.multiplyScalar(1/V.w),B.x*=i.x/2,B.y*=i.y/2,V.x*=i.x/2,V.y*=i.y/2,U.start.copy(B),U.start.z=0,U.end.copy(V),U.end.z=0;let o=U.closestPointToPointParameter(rt,!0);U.at(o,at);let l=b.lerp(B.z,V.z,o),d=l>=-1&&l<=1,f=rt.distanceTo(at)<K*.5;if(d&&f){U.start.fromBufferAttribute(s,t),U.end.fromBufferAttribute(c,t),U.start.applyMatrix4(a),U.end.applyMatrix4(a);let r=new C,i=new C;G.distanceSqToSegment(U.start,U.end,i,r),n.push({point:i,pointOnLine:r,distance:G.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,uv1:null})}}}var dt=class extends T{constructor(e=new Qe,t=new $e({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)tt.fromBufferAttribute(t,e),nt.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+tt.distanceTo(nt);let i=new j(r,2,1);return e.setAttribute(`instanceDistanceStart`,new F(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new F(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;if(r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;G=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;K=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),st.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?K*.5:ct(r,Math.max(r.near,st.distanceToPoint(G.origin)),s.resolution),st.radius+=c,G.intersectsSphere(st)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),ot.copy(o.boundingBox).applyMatrix4(a);let l;l=n?K*.5:ct(r,Math.max(r.near,ot.distanceToPoint(G.origin)),s.resolution),ot.expandByScalar(l),G.intersectsBox(ot)!==!1&&(n?lt(this,t):ut(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(et),this.material.uniforms.resolution.value.set(et.z,et.w))}},q={strong:`#185abd`,weak:`#8764b8`,move:`#c42b1c`,react:`#5c2e91`,compression:`#c42b1c`,tension:`#185abd`},J=e=>(Math.abs(e)<.005?0:e).toFixed(2);function ft(e,t,n,r,i){if(!t.length)return;let a=new Qe;a.setPositions(t);let o=new $e({color:n,linewidth:r,worldUnits:!1});i.push(o);let s=new dt(a,o);s.renderOrder=5,e.add(s)}function pt(e,t,n){if(!t.length)return;let r=new de;r.setAttribute(`position`,new A(t,3));let i=new T(r,new M({color:n,transparent:!0,opacity:.22,side:2,depthWrite:!1}));i.renderOrder=4,e.add(i)}var mt=(e,t)=>new C(e.p[3*t],e.p[3*t+1],e.p[3*t+2]);function ht(e,t,n,r,i,a){let o=new C(...n),s=0,c=null,l=null;for(let n=0;n<e.x.length;n++){let u=mt(e,n),d=u.clone().addScaledVector(o,t[n]*r);Math.abs(t[n])>Math.abs(t[s])&&(s=n),(n===0||n===e.x.length-1)&&i.push(u.x,u.y,u.z,d.x,d.y,d.z),c&&l&&(i.push(l.x,l.y,l.z,d.x,d.y,d.z),a.push(c.x,c.y,c.z,u.x,u.y,u.z,d.x,d.y,d.z),a.push(c.x,c.y,c.z,d.x,d.y,d.z,l.x,l.y,l.z)),c=u,l=d}return s}var gt=e=>e.reduce((e,t)=>Math.max(e,Math.abs(t)),0);function _t(e,t,n,r,i,a,o,s){let c=[],l=[],u=[],d=Object.entries(t.members);if(n===`deflection`){let n=t.maxMove>1e-9?r*.08*i/t.maxMove:0,a=[],o=null,f=null;for(let[e,t]of d){let r=null;for(let i=0;i<t.x.length;i++){let c=new C(t.u[3*i],t.u[3*i+1],t.u[3*i+2]),l=mt(t,i).addScaledVector(c,n);r&&a.push(r.x,r.y,r.z,l.x,l.y,l.z),r=l;let u=c.length();(!o||u>o.u)&&(o={at:l.clone(),u,id:e}),e===s&&(!f||u>f.u)&&(f={at:l.clone(),u})}}return ft(e,a,q.move,2.5,c),o&&l.push({at:o.at,text:`${J(o.u*1e3)} mm`,rank:2,key:`m:${o.id}`,tone:`move`}),f&&s!==o?.id&&l.push({at:f.at,text:`${J(f.u*1e3)} mm`,rank:3,key:`m:${s}`,tone:`move`}),u.push({swatch:`v3-sw res-move`,text:`Moved shape × ${Math.round(n)}`}),{tags:l,lineMats:c,key:u}}if(n===`moment`||n===`shear`){let t=e=>n===`moment`?e.Mz.map(e=>-e):e.Vy,a=e=>n===`moment`?e.My:e.Vz,o=(e,t)=>n===`moment`?t?e.My:e.Mz:t?e.Vz:e.Vy,f=0;for(let[,e]of d)f=Math.max(f,gt(t(e)),gt(a(e)));let p=f>1e-9?r*.12*i/f:0,m=n===`moment`?`kNm`:`kN`,h=[],g=[],_=[],v=[],y=!1;for(let[e,n]of d){let r=t(n),i=ht(n,r,n.axes[1],p,h,g),c=Math.abs(r[i]),u=(e,t,r)=>mt(n,e).addScaledVector(new C(...r),t[e]*p);(c>=.3*f||e===s)&&l.push({at:u(i,r,n.axes[1]),text:`${J(Math.abs(o(n,!1)[i]))} ${m}`,rank:(e===s?2:0)+c/f,key:`m:${e}`,tone:`strong`});let d=a(n),b=gt(d);if(b<.02*f)continue;y=!0;let x=ht(n,d,n.axes[2],p,_,v);(b>=.3*f||e===s)&&l.push({at:u(x,d,n.axes[2]),text:`${J(Math.abs(o(n,!0)[x]))} ${m}`,rank:(e===s?2:0)+b/f,key:`m:${e}`,tone:`weak`})}pt(e,g,q.strong),ft(e,h,q.strong,1.5,c),pt(e,v,q.weak),ft(e,_,q.weak,1.5,c);let b=n===`moment`?`Moment`:`Shear`;return u.push({swatch:`v3-sw res-strong`,text:`${b}, strong axis`}),y&&u.push({swatch:`v3-sw res-weak`,text:`${b}, weak axis`}),{tags:l,lineMats:c,key:u}}if(n===`axial`){let e=0;for(let[,t]of d)e=Math.max(e,gt(t.N));for(let[t,n]of d){let r=0;for(let e=0;e<n.N.length;e++)Math.abs(n.N[e])>Math.abs(n.N[r])&&(r=e);let i=n.N[r];if(e<=1e-9||Math.abs(i)<.2*e&&t!==s)continue;let a=mt(n,Math.floor(n.x.length/2));l.push({at:a,text:`${J(Math.abs(i))} kN ${i<0?`C`:`T`}`,rank:(t===s?2:0)+Math.abs(i)/e,key:`m:${t}`,tone:`axial`})}return u.push({swatch:`v3-sw res-comp`,text:`Compression`},{swatch:`v3-sw res-tens`,text:`Tension`}),{tags:l,lineMats:c,key:u}}if(n===`reactions`){let n=0;for(let e of Object.values(t.reactions))n=Math.max(n,Math.abs(e.F[2]),Math.hypot(e.F[0],e.F[1]));let i=[],s=[],d=(e,t)=>{let n=t.clone().sub(e),r=n.length();if(r<1e-6)return;let o=Math.min(r*.4,a*.4),c=t.clone().addScaledVector(n,-o/r);i.push(e.x,e.y,e.z,c.x,c.y,c.z);let l=new T(new fe(a*.13,o,10),new M({color:q.react}));l.quaternion.setFromUnitVectors(new C(0,1,0),n.clone().normalize()),l.position.copy(t.clone().addScaledVector(n,-o/2/r)),s.push(l)};for(let e of o){let i=t.reactions[e.point];if(!i||n<=1e-9)continue;let o=new C(e.at.x,e.at.y,e.at.z),s=e=>a*(.8+Math.abs(e)/n*2.4)*r,c=i.F[2],u=o.clone().add(new C(0,0,-a*.5));if(Math.abs(c)>.005*n){let t=s(c);c>0?d(u.clone().add(new C(0,0,-t)),u):d(u,u.clone().add(new C(0,0,-t))),l.push({at:u.clone().add(new C(0,0,-t-a*.4)),text:`${J(Math.abs(c))} kN${c<0?` down`:``}`,rank:Math.abs(c)/n,key:`p:${e.point}`,tone:`react`})}let f=Math.hypot(i.F[0],i.F[1]);if(f>.02*n){let t=new C(i.F[0],i.F[1],0).normalize(),r=s(f),c=o.clone().addScaledVector(t,-r);d(c,o),l.push({at:c.clone().addScaledVector(t,-a*.4),text:`${J(f)} kN`,rank:f/n,key:`p:${e.point}`,tone:`react`})}}return ft(e,i,q.react,2.5,c),e.add(...s),u.push({swatch:`v3-sw res-react`,text:`Reaction`}),{tags:l,lineMats:c,key:u}}return{tags:l,lineMats:c,key:u}}function vt(e){let t=new Map,n=0;for(let t of Object.values(e.members))n=Math.max(n,gt(t.N));let r=new Te(`#d2d0ce`);for(let[i,a]of Object.entries(e.members)){let e=0;for(let t of a.N)Math.abs(t)>Math.abs(e)&&(e=t);let o=n>1e-9?Math.min(1,Math.abs(e)/n):0,s=r.clone().lerp(new Te(e<0?q.compression:q.tension),.25+.75*Math.sqrt(o));t.set(i,`#${s.getHexString()}`)}return t}var Y=m(),yt={board:{walls:!0,roof:!1,joists:!1,found:!0,results:!0},plans:{walls:!0,roof:!0,joists:!0,found:!0,results:!1},frame3d:{walls:!1,roof:!1,joists:!1,found:!1,results:!0,points:!0,supports:!0,loads:!0,names:!0}},X=r((e,t)=>({show:{board:{...yt.board},plans:{...yt.plans},frame3d:{...yt.frame3d}},side:`3d`,fitN:0,setShow:(n,r)=>e({show:{...t().show,[n]:{...t().show[n],...r}}}),setSide:n=>e({side:n,fitN:t().fitN+1})})),bt=[{s:`3d`,label:`3D`},{s:`front`,label:`Front`},{s:`rear`,label:`Rear`},{s:`left`,label:`Left`},{s:`right`,label:`Right`},{s:`top`,label:`Top`}],xt={"3d":[-1,-1.35,.95],front:[0,-1,0],rear:[0,1,0],left:[-1,0,0],right:[1,0,0],top:[0,-1e-4,1]},St={pass:`#2e8a4e`,near:`#c08400`,fail:`#c42b1c`,error:`#c42b1c`,none:`#8a8886`},Z={steel:`#185abd`,timber:`#d9b98c`,other:`#7a7f87`,wallNew:`#dfe8f5`,wallOld:`#e4e1dc`,wallEdge:`#4a5563`,roof:`#f3d2bd`,roofEdge:`#c0703f`,found:`#c4bfb5`,foundEdge:`#7c776d`,pick:`#185abd`,node:`#3b3a39`,support:`#5c2e91`},Ct={G:`#8a5a2b`,QA:`#185abd`,QW:`#0f7b6c`},Q=C,$=e=>new Q(e.x,e.y,e.z);function wt(e,t){let n=new ce(e.map(([e,t])=>new P(e,t)));for(let e of t??[])n.holes.push(new w(e.map(([e,t])=>new P(e,t))));return n}function Tt(e){let t=$(e.p0),n=$(e.p1),r=t.distanceTo(n);if(r<1e-4)return null;let i=n.clone().sub(t).divideScalar(r),a=$(e.up);a.sub(i.clone().multiplyScalar(a.dot(i))),a.lengthSq()<1e-8&&(a=Math.abs(i.z)<.9?new Q(0,0,1):new Q(1,0,0),a.sub(i.clone().multiplyScalar(a.dot(i)))),a.normalize();let o=new Q().crossVectors(i,a),s=new me(wt(e.profile.outer,e.profile.holes),{depth:r,bevelEnabled:!1,steps:1,curveSegments:1});return s.applyMatrix4(new y().makeBasis(o,a,i.clone().negate()).setPosition(n)),s}function Et(e){let t=$(e.u).normalize(),n=$(e.v).normalize(),r=new Q().crossVectors(t,n),i=new me(wt(e.outer,e.holes),{depth:e.thick,bevelEnabled:!1,steps:1,curveSegments:1});return i.applyMatrix4(new y().makeBasis(t,n,r).setPosition($(e.origin).sub(r.clone().multiplyScalar(e.thick/2)))),i}function Dt(e){let t=[],n=[];for(let r of e.polys){if(r.length<3)continue;let e=ee.triangulateShape(r.map(e=>new P(e.x,e.y)),[]);for(let n of e)for(let e of n)t.push(r[e].x,r[e].y,r[e].z);r.forEach((e,t)=>{let i=r[(t+1)%r.length];n.push(e.x,e.y,e.z,i.x,i.y,i.z)})}let r=new de;r.setAttribute(`position`,new A(t,3)),r.computeVertexNormals();let i=new de;return i.setAttribute(`position`,new A(n,3)),{mesh:r,edges:i}}function Ot(e){if(e.shapes.every(e=>e.type===`facets`))return Dt({type:`facets`,polys:e.shapes.flatMap(e=>e.polys)});let t=[];for(let n of e.shapes){let e=n.type===`sweep`?Tt(n):n.type===`prism`?Et(n):null;e&&t.push(e)}if(!t.length)return null;let n=t.length===1?t[0]:we(t,!1);return t.length>1&&t.forEach(e=>e.dispose()),n?{mesh:n,edges:new he(n,25)}:null}function kt(e,t){switch(e.kind){case`wall`:return{colour:e.status===`existing`?Z.wallOld:Z.wallNew,opacity:e.bearing===!1?.2:.45,edge:Z.wallEdge,edgeOpacity:e.bearing===!1?.45:.8};case`roof`:return{colour:Z.roof,opacity:.32,edge:Z.roofEdge,edgeOpacity:.9};case`found`:return{colour:Z.found,opacity:.9,edge:Z.foundEdge,edgeOpacity:.7};case`node`:return{colour:Z.node,opacity:1,edge:Z.node,edgeOpacity:1};case`joist`:{let e=t?St[t]:Z.timber;return{colour:e,opacity:1,edge:At(e,.7),edgeOpacity:.5}}default:{let n=t?St[t]:e.material===`steel`?Z.steel:e.material===`timber`?Z.timber:Z.other;return e.ghost?{colour:n,opacity:.16,edge:At(n,.55),edgeOpacity:.3}:{colour:n,opacity:1,edge:At(n,.55),edgeOpacity:.9}}}}var At=(e,t)=>`#${new Te(e).multiplyScalar(t).getHexString()}`,jt={wall:`walls`,roof:`roof`,joist:`joists`,found:`found`};function Mt(e,t,n,r){let i=p(t,n);if(i)return`m:${i}`;if(e===`plans`&&r&&(r.kind===`wall`||r.kind===`area`))return`${r.kind===`wall`?`w`:`a`}:${r.id}`}function Nt(e){let t=[];return e.ref.member&&t.push(`m:${e.ref.member}`),e.kind===`wall`&&e.ref.wall&&t.push(`w:${e.ref.wall}`),(e.kind===`roof`||e.kind===`joist`)&&e.ref.area&&t.push(`a:${e.ref.area}`),e.ref.point&&t.push(`p:${e.ref.point}`),t}function Pt({mode:e,frame:t}){let r=o(e=>e.project),p=o(e=>e.selection),m=o(e=>e.select),_=n(e=>e.pick),y=l(),b=c(),x=s(),S=X(t=>t.show[e]),ee=X(e=>e.side),te=X(e=>e.fitN),C=X(e=>e.setShow),ne=X(e=>e.setSide),re=(0,I.useRef)(null),w=(0,I.useRef)(t);w.current=t;let ae=(0,I.useRef)(null),oe=(0,I.useRef)(null),E=(0,I.useRef)(null),[se,ce]=(0,I.useState)([]),le=(0,I.useMemo)(()=>!t&&r.foundations&&r.plans?i(r,x):void 0,[r,x,t]),O=(0,I.useMemo)(()=>t?t.view.model:u(r,le),[r,le,t]),k=(0,I.useMemo)(()=>{if(t)return t.tones;let e=new Map;for(let t of r.members)e.set(t.id,a(t,y[t.id],b));return e},[r,y,b,t]),A=(0,I.useMemo)(()=>{let e=new Set(O.solids.map(e=>e.kind));return{walls:e.has(`wall`),roof:e.has(`roof`),joists:e.has(`joist`),found:e.has(`found`),existing:O.solids.some(e=>e.kind===`wall`&&e.status===`existing`),fresh:O.solids.some(e=>e.kind===`wall`&&e.status!==`existing`),steel:O.solids.some(e=>(e.kind===`beam`||e.kind===`post`)&&e.material===`steel`),timber:O.solids.some(e=>(e.kind===`beam`||e.kind===`post`||e.kind===`joist`)&&e.material===`timber`),tones:new Set(O.solids.filter(e=>e.ref.member).map(e=>k.get(e.ref.member)??`none`))}},[O,k]);(0,I.useEffect)(()=>{let e=re.current,t=new ge({antialias:!0,alpha:!0});t.setPixelRatio(window.devicePixelRatio||1),t.domElement.className=`v3-canvas`,e.prepend(t.domElement);let n=new ke,r=new ie(35,1,.05,1e3);r.up.set(0,0,1);let i=new _e(-1,1,1,-1,.01,1e3);i.up.set(0,0,1),n.add(new ue(16777215,1.5));let a=new ye(16777215,1.7);a.position.set(-.6,-1,1.6),n.add(a);let o=new ye(16777215,.5);o.position.set(.8,.6,.4),n.add(o);let s=Bt();n.add(s);let c=new Ee;n.add(c);let l=new Ee;n.add(l);let u=new Ee;n.add(u);let d=new Le(r,t.domElement);d.mouseButtons={LEFT:D.ROTATE,MIDDLE:D.DOLLY,RIGHT:D.PAN},d.zoomToCursor=!0;let f=!1,p={renderer:t,scene:n,camera:r,persp:r,ortho:i,orthoH:10,controls:d,group:c,overlay:l,results:u,values:[],lineMats:[],ground:s,pickMesh:null,drawn:new Map,fitted:null,render:()=>{f||(f=!0,requestAnimationFrame(()=>{f=!1,E.current===p&&(t.render(n,p.camera),Ut(p,ae.current))}))}};E.current=p,d.addEventListener(`change`,p.render);let m=()=>{let n=Math.max(1,e.clientWidth),i=Math.max(1,e.clientHeight);t.setSize(n,i,!1),r.aspect=n/i,r.updateProjectionMatrix(),Vt(p,n/i);for(let e of p.lineMats)e.resolution.set(n,i);p.render()},h=new ResizeObserver(m);return h.observe(e),m(),()=>{h.disconnect(),d.dispose(),zt(p),Ft(p),s.geometry.dispose(),s.material.map?.dispose(),s.material.dispose(),t.dispose(),t.domElement.remove(),E.current=null}},[]),(0,I.useEffect)(()=>{let e=E.current,n=ae.current;if(!e||!n)return;zt(e),n.textContent=``;let i=new Map,a=(e,t,n)=>{let r=`${n?`l`:`m`}${e}${t}`,a=i.get(r);if(!a){let o=t<1;a=n?new v({color:e,transparent:o,opacity:t}):new g({color:e,transparent:o,opacity:t,depthWrite:!o,side:o?2:0}),i.set(r,a)}return a},o=O.solids.filter(e=>e.kind===`node`).length<=60,s=t?.show&&t.show!==`model`&&t.result&&S.results?t.show:void 0,c=t?S.results&&k.size>0:S.results,l=s===`deflection`||s===`moment`||s===`shear`||s===`reactions`,u=s===`axial`&&t?.result?vt(t.result):void 0;for(let i of O.solids){let p=jt[i.kind];if(p&&!S[p]||t&&i.kind===`node`&&!S.points)continue;let m=Ot(i);if(!m)continue;let h=kt(i,c?i.ref.member?t&&!k.has(i.ref.member)?void 0:k.get(i.ref.member)??`none`:i.kind===`joist`?d(f(r,i.ref.joists)):void 0:void 0),g=u&&i.ref.member?u.get(i.ref.member):void 0;g&&(h={colour:g,opacity:1,edge:At(g,.6),edgeOpacity:.9}),l&&(i.kind===`beam`||i.kind===`post`||i.kind===`node`)&&(h={...h,opacity:Math.min(h.opacity,.22),edgeOpacity:Math.min(h.edgeOpacity,.3)});let _=new T(m.mesh,a(h.colour,h.opacity,!1));_.userData.key=i.key,_.renderOrder=h.opacity<1?2:0;let v=new De(m.edges,a(h.edge,h.edgeOpacity,!0));v.renderOrder=h.opacity<1?3:1,e.group.add(_,v);let y={solid:i,mesh:_,edges:v};if(S.names!==!1&&(i.ref.member&&!s||i.ref.point&&S.points&&o&&!s)&&i.name&&i.tagAt){let e=document.createElement(`div`);e.className=i.ref.point?`v3-tag v3-tag-point`:`v3-tag`,e.textContent=i.name;let t=Nt(i)[0];e.onclick=()=>pe(t),n.appendChild(e),y.tag=e}e.drawn.set(i.key,y)}if(e.group.userData.mats=[...i.values()],It(e,t?.view,s||t&&c?{...S,loads:!1}:S),Rt(e),s&&t?.result){let r=Math.max(O.max.x-O.min.x,O.max.y-O.min.y,O.max.z-O.min.z,1),i=_t(e.results,t.result,s,t.scale??1,r,t.view.mark,t.view.supports,t.selKey?.startsWith(`m:`)?t.selKey.slice(2):void 0),{width:a,height:o}=e.renderer.domElement.getBoundingClientRect();for(let e of i.lineMats)e.resolution.set(Math.max(1,a),Math.max(1,o));e.lineMats=i.lineMats,e.values=i.tags.map(e=>{let t=document.createElement(`div`);return t.className=`v3-tag v3-val v3-val-${e.tone}`,t.textContent=e.text,e.key&&(t.onclick=()=>pe(e.key)),n.appendChild(t),{el:t,at:e.at,rank:e.rank}}),ce(e=>JSON.stringify(e)===JSON.stringify(i.key)?e:i.key)}else ce(e=>e.length?[]:e);let p=Math.max(O.max.x-O.min.x,O.max.y-O.min.y,4);e.ground.position.set((O.min.x+O.max.x)/2,(O.min.y+O.max.y)/2,-.002),e.ground.scale.setScalar(p*1.6);let m=[O.min.x,O.min.y,O.min.z,O.max.x,O.max.y,O.max.z];(!e.fitted||e.fitted.some((e,t)=>Math.abs(e-m[t])>2))&&(Ht(e,O,X.getState().side),e.fitted=m),fe(e),e.render()},[O,S,k,t?.view,t?.show,t?.scale,t?.result,t?.show&&t.show!==`model`?t.selKey:void 0]),(0,I.useEffect)(()=>{let e=E.current;e&&te&&(Ht(e,O,ee),e.render())},[te]);let j=t?t.selKey:Mt(e,r,p,_),de=(0,I.useRef)(j);de.current=j;function fe(e){e.pickMesh&&=(e.scene.remove(e.pickMesh),e.pickMesh.material.dispose(),null);let t=de.current;for(let n of e.drawn.values()){let r=!!t&&Nt(n.solid).includes(t);if(n.tag&&n.tag.classList.toggle(`on`,r),r&&!e.pickMesh){let t=new T(n.mesh.geometry,new M({color:Z.pick,transparent:!0,opacity:.35,depthTest:!1,depthWrite:!1}));t.renderOrder=10,e.scene.add(t),e.pickMesh=t}}}(0,I.useEffect)(()=>{let e=E.current;e&&(fe(e),e.render())},[j]);function pe(t){if(w.current)return w.current.onPick(t);let r=n.getState();if(!t){m(null),e===`plans`&&r.setPick(null);return}let[i,a]=[t.slice(0,1),t.slice(2)];i===`m`?(e===`plans`&&r.setPick(null),m({kind:`member`,id:a})):e===`plans`?(m(null),r.setPick({kind:i===`w`?`wall`:`area`,id:a})):m(null)}(0,I.useEffect)(()=>{let e=E.current;if(!e)return;let t=e.renderer.domElement,n=null,r=e=>{n=e.button===0?{x:e.clientX,y:e.clientY}:null},i=r=>{if(!n||Math.hypot(r.clientX-n.x,r.clientY-n.y)>4)return;n=null;let i=Lt(e,r,t);pe(i?Nt(i.solid)[0]:null)},a=null,o=()=>oe.current,s=n=>{if(!w.current?.hover)return;if(n.buttons){o()?.classList.remove(`on`);return}let r=!a;a=n,r&&requestAnimationFrame(()=>{let n=a;a=null;let r=o(),i=w.current;if(!r||!i?.hover)return;let s=Lt(e,n,t),c=s?i.hover(Nt(s.solid)[0],s.point):void 0;if(t.style.cursor=s?`pointer`:``,!c)return void r.classList.remove(`on`);let l=t.getBoundingClientRect();r.textContent=c,r.classList.add(`on`);let u=n.clientX-l.left+16,d=n.clientY-l.top+18;r.style.transform=`translate(${Math.min(u,l.width-r.offsetWidth-8)}px, ${Math.min(d,l.height-r.offsetHeight-8)}px)`})},c=()=>o()?.classList.remove(`on`);return t.addEventListener(`pointerdown`,r),t.addEventListener(`pointerup`,i),t.addEventListener(`pointermove`,s),t.addEventListener(`pointerleave`,c),()=>{t.removeEventListener(`pointerdown`,r),t.removeEventListener(`pointerup`,i),t.removeEventListener(`pointermove`,s),t.removeEventListener(`pointerleave`,c)}},[e]);let me=t?[{k:`names`,label:`Names`,on:!0},{k:`points`,label:`Points`,on:!0},{k:`supports`,label:`Supports`,on:!!t.view.supports.length},{k:`loads`,label:`Loads`,on:!!t.view.arrows.length},{k:`results`,label:`Results`,on:!0}]:[{k:`walls`,label:`Walls`,on:A.walls},{k:`roof`,label:`Roof`,on:A.roof},{k:`joists`,label:`Joists`,on:A.joists},{k:`found`,label:`Foundations`,on:A.found},{k:`results`,label:`Results`,on:!0}],he=t?S.results&&k.size>0:S.results,ve=t&&S.loads&&!he?[`G`,`QA`,`QW`].filter(e=>t.view.arrows.some(t=>t.action===e)).map(e=>({swatch:`v3-sw arrow-${e}`,text:e===`G`?`Dead`:e===`QA`?`Live`:`Wind`})):[],N=t?.show&&t.show!==`model`&&t.result&&S.results?se:[],be=N.length?N:[...he&&!(t&&[...A.tones].every(e=>e===`none`))?[...A.tones.has(`pass`)?[{swatch:`v3-sw tone-pass`,text:`OK`}]:[],...A.tones.has(`near`)?[{swatch:`v3-sw tone-near`,text:`0.90 to 1.00`}]:[],...A.tones.has(`fail`)||A.tones.has(`error`)?[{swatch:`v3-sw tone-fail`,text:`Fails`}]:[],...A.tones.has(`none`)?[{swatch:`v3-sw tone-none`,text:`To do`}]:[]]:[...S.walls&&A.existing?[{swatch:`v3-sw wall-old`,text:`Existing wall`}]:[],...S.walls&&A.fresh?[{swatch:`v3-sw wall-new`,text:`New wall`}]:[],...S.roof&&A.roof?[{swatch:`v3-sw roof`,text:`Roof`}]:[],...A.steel?[{swatch:`v3-sw steel`,text:`Steel`}]:[],...A.timber?[{swatch:`v3-sw timber`,text:`Timber`}]:[]],...ve];return(0,Y.jsxs)(`div`,{className:`v3-wrap`,ref:re,"data-mode":e,children:[(0,Y.jsx)(`div`,{className:`v3-tags`,ref:ae}),t&&(0,Y.jsx)(`div`,{className:`v3-hover`,ref:oe,role:`tooltip`}),(0,Y.jsxs)(`div`,{className:`v3-bar`,children:[(0,Y.jsx)(`div`,{className:`v3-seg`,role:`group`,"aria-label":`View from`,children:bt.map(e=>(0,Y.jsx)(`button`,{className:ee===e.s?`on`:``,"aria-pressed":ee===e.s,onClick:()=>ne(e.s),children:e.label},e.s))}),(0,Y.jsxs)(`div`,{className:`v3-show`,role:`group`,"aria-label":`Show`,children:[(0,Y.jsx)(`span`,{className:`v3-show-head`,children:`Show`}),me.map(t=>(0,Y.jsxs)(`label`,{className:t.on?``:`off`,children:[(0,Y.jsx)(`input`,{type:`checkbox`,checked:!!S[t.k]&&t.on,disabled:!t.on,onChange:n=>C(e,{[t.k]:n.target.checked})}),t.label]},t.k))]})]}),(0,Y.jsx)(h,{items:be}),!O.solids.length&&(0,Y.jsx)(`div`,{className:`v3-empty`,children:t?`No points yet`:`Nothing on the plans yet`})]})}function Ft(e){for(let t of e.overlay.children)t.geometry?.dispose(),t.material?.dispose();e.overlay.clear()}function It(e,t,n){if(Ft(e),!t)return;let r=t.mark;if(n.supports)for(let n of t.supports){let t=n.turn.every(Boolean),i=t?new Ce(r*.9,r*.9,r*.35):new fe(r*.45,r*.7,4);t||i.rotateX(Math.PI/2);let a=new T(i,new g({color:Z.support,transparent:!n.held[2],opacity:n.held[2]?1:.5}));a.position.set(n.at.x,n.at.y,n.at.z-r*.35-r*.1),e.overlay.add(a)}if(n.loads)for(let n of t.arrows){let t=$(n.from),i=$(n.to),a=i.clone().sub(t),o=a.length();if(o<1e-6)continue;let s=Ct[n.action],c=Math.min(o*.35,r*.45),l=new T(new xe(r*.035,r*.035,o-c,6),new M({color:s})),u=new T(new fe(r*.14,c,10),new M({color:s})),d=new te().setFromUnitVectors(new Q(0,1,0),a.clone().normalize());l.quaternion.copy(d),u.quaternion.copy(d),l.position.copy(t.clone().add(a.clone().multiplyScalar((o-c)/2/o))),u.position.copy(i.clone().sub(a.clone().multiplyScalar(c/2/o))),e.overlay.add(l,u)}}function Lt(e,t,n){let r=n.getBoundingClientRect(),i=new oe;i.setFromCamera(new P((t.clientX-r.left)/r.width*2-1,-((t.clientY-r.top)/r.height)*2+1),e.camera);let a=i.intersectObjects([...e.drawn.values()].map(e=>e.mesh),!1).map(t=>({solid:e.drawn.get(t.object.userData.key)?.solid,point:t.point})),o=a.find(e=>e.solid?.kind===`node`)??a.find(e=>e.solid?.ref.member)??a.find(e=>e.solid&&Nt(e.solid).length);return o?.solid?{solid:o.solid,point:{x:o.point.x,y:o.point.y,z:o.point.z}}:null}function Rt(e){e.results.traverse(e=>{let t=e;t.geometry?.dispose(),t.material?.dispose()}),e.results.clear();for(let t of e.values)t.el.remove();e.values=[],e.lineMats=[]}function zt(e){Rt(e);for(let t of e.drawn.values())t.mesh.geometry.dispose(),t.edges.geometry.dispose();for(let t of e.group.userData.mats??[])t.dispose();e.group.clear(),e.drawn.clear(),e.pickMesh&&=(e.scene.remove(e.pickMesh),e.pickMesh.material.dispose(),null)}function Bt(){let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`);if(t){let e=t.createRadialGradient(128,128,0,128,128,128);e.addColorStop(0,`rgba(214, 205, 186, 0.75)`),e.addColorStop(.6,`rgba(222, 214, 198, 0.45)`),e.addColorStop(1,`rgba(230, 224, 212, 0)`),t.fillStyle=e,t.fillRect(0,0,256,256)}let n=new ve(e),r=new T(new x(2,2),new M({map:n,transparent:!0,depthWrite:!1}));return r.renderOrder=-1,r}function Vt(e,t){let n=e.orthoH;Object.assign(e.ortho,{left:-n*t,right:n*t,top:n,bottom:-n}),e.ortho.updateProjectionMatrix()}function Ht(e,t,n){let r=$(t.min),i=$(t.max),a=r.clone().add(i).multiplyScalar(.5),o=Math.max(1,r.distanceTo(i)/2),s=new Q(...xt[n]).normalize(),c=e.persp,l=n!==`3d`,u=l?e.ortho:c,d=c.fov*Math.PI/180,f=Math.min(d,2*Math.atan(Math.tan(d/2)*c.aspect)),p=l?o*4:o/Math.sin(f/2)*1.02;if(u.position.copy(a.clone().add(s.multiplyScalar(p))),u.near=l?.01:Math.max(.01,p/200),u.far=p*20,u.lookAt(a),u.updateMatrixWorld(),l){let[t,n]=[.5,.5],a=new Q;for(let e of[r.x,i.x])for(let o of[r.y,i.y])for(let s of[r.z,i.z])a.set(e,o,s).applyMatrix4(u.matrixWorldInverse),t=Math.max(t,Math.abs(a.x)),n=Math.max(n,Math.abs(a.y));e.ortho.zoom=1,e.orthoH=Math.max(n,t/c.aspect)*1.25,Vt(e,c.aspect)}u.updateProjectionMatrix(),e.camera!==u&&(e.camera=u,e.controls.object=u),e.controls.target.copy(a),e.controls.update()}function Ut(e,t){if(!t)return;let n=t.clientWidth,r=t.clientHeight,i=new Q,a=[];for(let t of[...e.values].sort((e,t)=>t.rank-e.rank)){i.copy(t.at).project(e.camera);let o=i.z>1||i.z<-1||Math.abs(i.x)>1.05||Math.abs(i.y)>1.05,s=Math.round((i.x+1)/2*n),c=Math.round((1-i.y)/2*r);if(!o){let e=Number(t.el.dataset.w)||(t.el.dataset.w=String(t.el.offsetWidth||60),Number(t.el.dataset.w));o=a.some(t=>Math.abs(t.x-s)<(t.w+e)/2+2&&Math.abs(t.y-c)<23),o||a.push({x:s,y:c,w:e})}t.el.style.display=o?`none`:``,o||(t.el.style.transform=`translate(${s}px, ${c}px) translate(-50%, -50%)`)}let o=[...e.drawn.values()].filter(e=>e.tag&&e.solid.tagAt).sort((e,t)=>Number(t.tag.classList.contains(`on`))-Number(e.tag.classList.contains(`on`)));for(let t of o){let o=t.tag;i.copy($(t.solid.tagAt)).project(e.camera);let s=i.z>1||i.z<-1||Math.abs(i.x)>1.05||Math.abs(i.y)>1.05,c=Math.round((i.x+1)/2*n),l=Math.round((1-i.y)/2*r);if(!s){let e=Number(o.dataset.w)||(o.dataset.w=String(o.offsetWidth||30),Number(o.dataset.w));s=a.some(t=>Math.abs(t.x-c)<(t.w+e)/2+2&&Math.abs(t.y-l)<23),s||a.push({x:c,y:l,w:e})}o.style.display=s?`none`:``,s||(o.style.transform=`translate(${c}px, ${l}px) translate(-50%, -50%)`)}}export{Pt as View3D,X as useView3D};