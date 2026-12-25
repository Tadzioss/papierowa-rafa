// Unified Multi-Touch Virtual Analog Joystick (Mobile) + Mouse + Keyboard + Gamepad API

export class InputController {
  constructor(canvas, logicalW, logicalH, touchControls, onDash, onPause) {
    this.canvas = canvas;
    this.W = logicalW;
    this.H = logicalH;
    this.joyBase = touchControls?.joyBase || null;
    this.joyKnob = touchControls?.joyKnob || null;
    this.dashBtn = touchControls?.dashBtn || null;
    this.onDash = onDash;
    this.onPause = onPause;

    this.mode = 'pointer'; // 'pointer' | 'touch-joy' | 'keyboard' | 'gamepad'
    this.pointerActive = false;
    this.isTouch = false;
    this.tx = logicalW * 0.5;
    this.ty = logicalH * 0.5;
    this.cursorX = logicalW * 0.5;
    this.cursorY = logicalH * 0.5;

    this.joyPointerId = null;
    this.joyOriginX = 0;
    this.joyOriginY = 0;
    this.joyAxisX = 0;
    this.joyAxisY = 0;
    this.joyMaxRadius = 42;
    this.joyDeadzone = 0.08;

    this.keys = new Set();
    this.prevPadDash = false;
    this.prevPadPause = false;

    this._bindEvents();
  }

  resize(logicalW, logicalH) {
    this.W = logicalW;
    this.H = logicalH;
  }

  resetTouchJoystick() {
    this.joyPointerId = null;
    this.joyAxisX = 0;
    this.joyAxisY = 0;
    if (this.joyBase) {
      this.joyBase.classList.remove('engaged');
      this.joyBase.style.left = '';
      this.joyBase.style.right = '';
      this.joyBase.style.top = '';
      this.joyBase.style.bottom = '';
    }
    if (this.joyKnob) {
      this.joyKnob.style.transform = 'translate3d(0px, 0px, 0px)';
    }
  }

  _showTouchUi() {
    this.isTouch = true;
    if (this.joyBase) this.joyBase.classList.add('touch-shown');
    if (this.dashBtn) this.dashBtn.classList.add('touch-shown');
  }

  _toLogical(clientX, clientY) {
    const r = this.canvas.getBoundingClientRect();
    return {
      x: Math.max(24, Math.min(this.W - 24, ((clientX - r.left) / Math.max(1, r.width)) * this.W)),
      y: Math.max(58, Math.min(this.H - 42, ((clientY - r.top) / Math.max(1, r.height)) * this.H))
    };
  }

  _startJoystick(e, anchorToTouch) {
    this._showTouchUi();
    this.mode = 'touch-joy';
    this.joyPointerId = e.pointerId;

    if (this.joyBase) {
      this.joyBase.classList.add('engaged');
      const rect = this.joyBase.getBoundingClientRect();
      const baseHalf = rect.width * 0.5 || 59;

      if (anchorToTouch) {
        const appRect = this.canvas.getBoundingClientRect();
        const cx = Math.max(appRect.left + baseHalf + 8, Math.min(appRect.right - baseHalf - 8, e.clientX));
        const cy = Math.max(appRect.top + baseHalf + 70, Math.min(appRect.bottom - baseHalf - 8, e.clientY));
        this.joyBase.style.left = `${cx - appRect.left - baseHalf}px`;
        this.joyBase.style.right = 'auto';
        this.joyBase.style.top = `${cy - appRect.top - baseHalf}px`;
        this.joyBase.style.bottom = 'auto';
        this.joyOriginX = cx;
        this.joyOriginY = cy;
      } else {
        this.joyOriginX = rect.left + baseHalf;
        this.joyOriginY = rect.top + baseHalf;
      }
    } else {
      this.joyOriginX = e.clientX;
      this.joyOriginY = e.clientY;
    }

    this._updateJoystick(e.clientX, e.clientY);
  }

  _updateJoystick(clientX, clientY) {
    const dx = clientX - this.joyOriginX;
    const dy = clientY - this.joyOriginY;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(this.joyMaxRadius, dist);
    const angle = dist > 0.001 ? Math.atan2(dy, dx) : 0;

    const kx = Math.cos(angle) * clamped;
    const ky = Math.sin(angle) * clamped;
    if (this.joyKnob) {
      this.joyKnob.style.transform = `translate3d(${kx.toFixed(1)}px, ${ky.toFixed(1)}px, 0px)`;
    }

    const norm = clamped / this.joyMaxRadius;
    if (norm < this.joyDeadzone) {
      this.joyAxisX = 0;
      this.joyAxisY = 0;
    } else {
      const mag = (norm - this.joyDeadzone) / (1 - this.joyDeadzone);
      this.joyAxisX = Math.cos(angle) * mag;
      this.joyAxisY = Math.sin(angle) * mag;
    }
  }

  _bindEvents() {
    if (this.joyBase) {
      this.joyBase.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (this.joyPointerId === null) this._startJoystick(e, false);
      });
    }

    this.canvas.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') {
        e.preventDefault();
        if (this.joyPointerId === null) this._startJoystick(e, true);
        return;
      }
      this.mode = 'pointer';
      this.isTouch = false;
      const pt = this._toLogical(e.clientX, e.clientY);
      this.tx = pt.x; this.ty = pt.y;
      this.cursorX = pt.x; this.cursorY = pt.y;
      this.pointerActive = true;
      this.onDash();
    });

    this.canvas.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      this.mode = 'pointer';
      this.isTouch = false;
      const pt = this._toLogical(e.clientX, e.clientY);
      this.tx = pt.x; this.ty = pt.y;
      this.cursorX = pt.x; this.cursorY = pt.y;
      this.pointerActive = true;
    });

    window.addEventListener('pointermove', (e) => {
      if (this.joyPointerId !== null && e.pointerId === this.joyPointerId) {
        this._updateJoystick(e.clientX, e.clientY);
      }
    });

    const releaseJoy = (e) => {
      if (this.joyPointerId !== null && e.pointerId === this.joyPointerId) {
        this.resetTouchJoystick();
      }
    };
    window.addEventListener('pointerup', releaseJoy);
    window.addEventListener('pointercancel', releaseJoy);
    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    if (this.dashBtn) {
      this.dashBtn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this._showTouchUi();
        this.onDash();
      });
    }

    window.addEventListener('keydown', (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        e.preventDefault();
      }
      if (e.code === 'KeyP' || e.code === 'Escape') {
        this.onPause();
        return;
      }
      if (e.code === 'Space' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        this.onDash();
        return;
      }
      if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        this.mode = 'keyboard';
        this.keys.add(e.code);
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });
  }

  sample() {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads && pads.find((p) => p && p.connected);
    if (pad) {
      const ax = Math.abs(pad.axes[0] || 0) > 0.16 ? pad.axes[0] : 0;
      const ay = Math.abs(pad.axes[1] || 0) > 0.16 ? pad.axes[1] : 0;
      if (ax !== 0 || ay !== 0) this.mode = 'gamepad';
      const dashNow = !!(pad.buttons[0]?.pressed || pad.buttons[5]?.pressed || pad.buttons[7]?.pressed);
      if (dashNow && !this.prevPadDash) this.onDash();
      this.prevPadDash = dashNow;
      const pauseNow = !!(pad.buttons[9]?.pressed);
      if (pauseNow && !this.prevPadPause) this.onPause();
      this.prevPadPause = pauseNow;
      if (this.mode === 'gamepad') {
        return { mode: 'axis', axisX: ax, axisY: ay };
      }
    }

    if (this.mode === 'touch-joy') {
      return { mode: 'axis', axisX: this.joyAxisX, axisY: this.joyAxisY };
    }

    if (this.mode === 'keyboard') {
      const ax = (this.keys.has('KeyD') || this.keys.has('ArrowRight') ? 1 : 0) -
                 (this.keys.has('KeyA') || this.keys.has('ArrowLeft') ? 1 : 0);
      const ay = (this.keys.has('KeyS') || this.keys.has('ArrowDown') ? 1 : 0) -
                 (this.keys.has('KeyW') || this.keys.has('ArrowUp') ? 1 : 0);
      const len = Math.hypot(ax, ay) || 1;
      return { mode: 'axis', axisX: ax / len, axisY: ay / len };
    }

    return {
      mode: 'target',
      active: this.pointerActive,
      tx: this.tx,
      ty: this.ty
    };
  }
}
