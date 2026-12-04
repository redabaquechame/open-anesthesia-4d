/**
 * Safety net: a crash while drawing a screen shows a French message with a way out, never a white page.
 * `scope="room"` wraps one room (the header and tab bar stay usable); `scope="app"` wraps everything.
 * A screen whose code failed to download (offline, or a new version was deployed) gets its own message.
 */
import { Component, type ErrorInfo, type ReactNode } from 'react';

const LOCAL_KEYS = ['oa.practice.v1', 'oa4d.parcours.v1', 'oa4d.revision.v1', 'oa4d.courses.v1'];

export function isChunkError(e: unknown): boolean {
  const m = e instanceof Error ? `${e.name} ${e.message}` : String(e);
  return /dynamically imported module|Importing a module script failed|ChunkLoadError|Failed to fetch|error loading dynamically/i.test(m);
}

interface Props {
  scope: 'app' | 'room';
  children: ReactNode;
  /** Changing it clears the error (e.g. the room id), so leaving the room recovers. */
  resetKey?: string;
  /** Small parts (a decorative 3D view) can simply disappear. */
  silent?: boolean;
}

export class ErrorBoundary extends Component<Props, { error: unknown; prevKey?: string }> {
  state: { error: unknown; prevKey?: string } = { error: null, prevKey: this.props.resetKey };

  static getDerivedStateFromError(error: unknown) {
    return { error };
  }

  static getDerivedStateFromProps(props: Props, state: { error: unknown; prevKey?: string }) {
    if (props.resetKey !== state.prevKey) return { error: null, prevKey: props.resetKey };
    return null;
  }

  componentDidCatch(error: unknown, info: ErrorInfo) {
    console.error('Écran interrompu :', error, info.componentStack);
  }

  private home = () => {
    window.location.assign(window.location.pathname + window.location.search);
  };

  private wipe = () => {
    if (!window.confirm('Effacer la progression enregistrée sur cet appareil (révision, cours, parcours, entraînement) ? Cette action est définitive.')) return;
    try {
      const prefixes = ['oa4d.', 'oa4d-', 'oa.'];
      for (const k of new Set([...LOCAL_KEYS, ...Object.keys(localStorage)])) {
        if (prefixes.some((p) => k.startsWith(p))) localStorage.removeItem(k);
      }
    } catch {
      /* storage blocked */
    }
    this.home();
  };

  render() {
    const { error } = this.state;
    if (error === null || error === undefined) return this.props.children;
    if (this.props.silent) return null;
    const chunk = isChunkError(error);
    const btn = 'min-h-11 px-4 rounded border border-oa-hairline bg-oa-raised hover:bg-oa-hover text-sm text-white cursor-pointer';
    return (
      <div role="alert" className={`${this.props.scope === 'app' ? 'min-h-screen' : 'flex-1'} w-full flex items-start justify-center bg-oa-canvas px-4 py-10 text-slate-200`}>
        <div className="max-w-[520px] w-full">
          <h1 className="text-xl font-semibold text-white">{chunk ? 'Cet écran n’a pas pu se charger' : 'Cet écran a rencontré une erreur'}</h1>
          <p className="mt-2 text-sm text-oa-text-dim">
            {chunk
              ? 'La connexion a été coupée ou une nouvelle version vient d’être publiée. Vérifiez la connexion, puis rechargez.'
              : 'Ce n’est pas de votre faute. Rechargez l’écran ; si l’erreur revient, revenez à l’accueil.'}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button onClick={() => window.location.reload()} className={`${btn} bg-white text-oa-canvas hover:bg-slate-100 font-semibold`}>
              Recharger
            </button>
            <button onClick={this.home} className={btn}>Revenir à l’accueil</button>
          </div>
          {!chunk && (
            <p className="mt-6 text-[12px] text-oa-text-muted">
              Si l’erreur revient à chaque ouverture, des données enregistrées sur cet appareil peuvent être abîmées.{' '}
              <button onClick={this.wipe} className="underline cursor-pointer">Effacer ma progression locale</button>
            </p>
          )}
        </div>
      </div>
    );
  }
}
