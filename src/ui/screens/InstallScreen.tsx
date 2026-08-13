import { Button } from '@/components/Button';
import { InstallHint } from '@/ui/components/InstallHint';
import { useUiStore } from '@/state/useUiStore';

export function InstallScreen() {
  const goTo = useUiStore((s) => s.goTo);
  return (
    <div className="screen">
      <div className="screen__header">
        <Button variant="ghost" icon="←" onClick={() => goTo('start')}>
          Terug
        </Button>
        <h1 className="screen__title">Installeren als app</h1>
      </div>
      <div className="screen__body stack" style={{ maxWidth: 760 }}>
        <p>
          Je kunt Mats Wereldreiziger als echte app op je tablet zetten. Dan opent hij op volledig
          scherm, zonder adresbalk, en werkt hij ook zonder internet.
        </p>
        <InstallHint />
      </div>
    </div>
  );
}
