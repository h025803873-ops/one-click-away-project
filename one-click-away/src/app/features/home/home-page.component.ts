import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="home">
      <div class="grid"></div>
      <div class="card">
        <div class="lock">🔒</div>
        <h1 class="title">One Click Away</h1>
        <p class="subtitle">סימולציית מודעות לפישינג</p>

        <div class="actions">
          <a class="btn primary" routerLink="/admin">כניסת מנהלת</a>
          <a class="btn ghost" routerLink="/invite/abc123">התחלת הדגמה</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .home {
      position: relative;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      direction: rtl;
      overflow: hidden;
      background: radial-gradient(circle at 50% 30%, rgba(255, 59, 78, 0.12), transparent 60%), #07070b;
      font-family: 'Heebo', 'Segoe UI', Arial, sans-serif;
    }
    .grid {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgba(255, 59, 78, 0.05) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 59, 78, 0.05) 1px, transparent 1px);
      background-size: 40px 40px;
      -webkit-mask-image: radial-gradient(circle at center, #000 40%, transparent 80%);
      mask-image: radial-gradient(circle at center, #000 40%, transparent 80%);
      pointer-events: none;
    }
    .card {
      position: relative;
      width: 100%;
      max-width: 400px;
      text-align: center;
      background: rgba(18, 8, 10, 0.82);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 59, 78, 0.28);
      border-radius: 18px;
      padding: 44px 32px 36px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6), 0 0 50px rgba(255, 59, 78, 0.12);
    }
    .card::before {
      content: "";
      position: absolute;
      top: 0; left: 18px; right: 18px;
      height: 3px; border-radius: 3px;
      background: linear-gradient(90deg, transparent, #ff3b4e, transparent);
      box-shadow: 0 0 16px rgba(255, 59, 78, 0.7);
    }
    .lock { font-size: 46px; filter: drop-shadow(0 0 16px rgba(255, 59, 78, 0.6)); }
    .title { margin: 14px 0 6px; color: #fff; font-size: 30px; font-weight: 800; letter-spacing: -0.5px; }
    .subtitle {
      margin: 0 0 28px; color: #ff9aa6; font-size: 12px;
      font-family: 'JetBrains Mono', monospace; letter-spacing: 2px; text-transform: uppercase;
    }
    .actions { display: flex; flex-direction: column; gap: 12px; }
    .btn {
      display: block; padding: 13px; border-radius: 11px;
      font-size: 15px; font-weight: 800; text-decoration: none; cursor: pointer;
      transition: filter 0.2s, box-shadow 0.2s, transform 0.12s, background 0.2s;
    }
    .btn.primary {
      background: linear-gradient(135deg, #b3283a, #ff3b4e);
      color: #fff; letter-spacing: 1px;
    }
    .btn.primary:hover { filter: brightness(1.1); box-shadow: 0 0 24px rgba(255, 59, 78, 0.5); }
    .btn.primary:active { transform: scale(0.98); }
    .btn.ghost {
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.12);
      color: #d9c2c5;
    }
    .btn.ghost:hover { background: rgba(255, 255, 255, 0.08); }
  `],
})
export class HomePageComponent {}
