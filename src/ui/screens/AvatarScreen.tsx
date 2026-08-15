import { useEffect, useState } from 'react';
import { Button } from '@/components/Button';
import { AvatarPreview } from '@/ui/components/AvatarPreview';
import { useUiStore } from '@/state/useUiStore';
import { useProgressStore } from '@/state/useProgressStore';
import {
  ACCESSORY_OPTIONS,
  accessoryUnlocked,
  BACKPACK_COLORS,
  headwearUnlocked,
  LOCKED_ACCESSORIES,
  LOCKED_HEADWEAR,
  DEFAULT_AVATAR,
  HEADWEAR_COLORS,
  HEADWEAR_OPTIONS,
  MATS_REFERENCE_PHOTO,
  PANTS_COLORS,
  SHIRT_COLORS,
  SHOES_COLORS,
  SKIN_COLORS,
  type ColorOption,
} from '@/data/avatarOptions';
import type { AvatarConfig } from '@/data/types';
import { assetExists } from '@/utils/assets';

/**
 * Avatar-editor.
 *
 * De avatar is een ORIGINEEL blokkerig ontwerp. Er wordt bewust geen
 * realistische gelijkenis van Mats nagemaakt. Zodra het bestand
 * public/content/avatar/mats-reference.jpg bestaat, kan de foto op het
 * gezicht gezet worden met de schakelaar onderaan.
 */
export function AvatarScreen() {
  const goTo = useUiStore((s) => s.goTo);
  const avatar = useProgressStore((s) => s.avatar);
  const setAvatar = useProgressStore((s) => s.setAvatar);
  const unlockedOutfits = useProgressStore((s) => s.outfits);
  const unlockedAccessories = useProgressStore((s) => s.accessories);
  const [photoAvailable, setPhotoAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    let cancelled = false;
    void assetExists(MATS_REFERENCE_PHOTO).then((exists) => {
      if (!cancelled) setPhotoAvailable(exists);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const update = <K extends keyof AvatarConfig>(key: K, value: AvatarConfig[K]) => {
    setAvatar({ ...avatar, [key]: value });
  };

  return (
    <div className="screen">
      <div className="screen__header">
        <Button variant="ghost" icon="←" onClick={() => goTo('start')}>
          Terug
        </Button>
        <h1 className="screen__title">Avatar</h1>
        <Button variant="secondary" icon="↺" onClick={() => setAvatar(DEFAULT_AVATAR)}>
          Standaard
        </Button>
      </div>

      <div className="screen__body stack">
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <AvatarPreview config={avatar} height={280} />
        </div>

        <ColorPicker
          label="Shirtkleur"
          options={SHIRT_COLORS}
          value={avatar.shirtColor}
          onChange={(v) => update('shirtColor', v)}
        />
        <ColorPicker
          label="Broekkleur"
          options={PANTS_COLORS}
          value={avatar.pantsColor}
          onChange={(v) => update('pantsColor', v)}
        />
        <ColorPicker
          label="Schoenen"
          options={SHOES_COLORS}
          value={avatar.shoesColor}
          onChange={(v) => update('shoesColor', v)}
        />
        <ColorPicker
          label="Huidskleur"
          options={SKIN_COLORS}
          value={avatar.skinColor}
          onChange={(v) => update('skinColor', v)}
        />

        <div className="field">
          <label>Hoofddeksel</label>
          <div className="choice-row">
            {HEADWEAR_OPTIONS.map((option) => {
              const open = headwearUnlocked(option.id, unlockedOutfits);
              return (
                <button
                  key={option.id}
                  type="button"
                  className="choice"
                  data-selected={avatar.headwear === option.id}
                  disabled={!open}
                  title={open ? option.description : LOCKED_HEADWEAR[option.id]}
                  onClick={() => open && update('headwear', option.id)}
                >
                  {!open
                    ? '🔒 '
                    : option.id === 'cap'
                      ? '🧢 '
                      : option.id === 'ranger-hat'
                        ? '🤠 '
                        : '🙂 '}
                  {option.label}
                </button>
              );
            })}
          </div>
          {!headwearUnlocked(avatar.headwear, unlockedOutfits) && (
            <p className="muted" style={{ marginTop: '0.4rem' }}>
              🔒 {LOCKED_HEADWEAR[avatar.headwear]}
            </p>
          )}
        </div>

        {avatar.headwear !== 'none' && (
          <ColorPicker
            label="Kleur hoofddeksel"
            options={HEADWEAR_COLORS}
            value={avatar.headwearColor}
            onChange={(v) => update('headwearColor', v)}
          />
        )}

        <div className="field">
          <label>Rugzak</label>
          <div className="choice-row">
            <button
              type="button"
              className="choice"
              data-selected={avatar.backpack}
              onClick={() => update('backpack', true)}
            >
              🎒 Wel
            </button>
            <button
              type="button"
              className="choice"
              data-selected={!avatar.backpack}
              onClick={() => update('backpack', false)}
            >
              🚫 Niet
            </button>
          </div>
        </div>

        {avatar.backpack && (
          <ColorPicker
            label="Kleur rugzak"
            options={BACKPACK_COLORS}
            value={avatar.backpackColor}
            onChange={(v) => update('backpackColor', v)}
          />
        )}

        <div className="field">
          <label>Accessoire</label>
          <div className="choice-row">
            {ACCESSORY_OPTIONS.map((option) => {
              const open = accessoryUnlocked(option.id, unlockedAccessories);
              return (
                <button
                  key={option.id}
                  type="button"
                  className="choice"
                  data-selected={avatar.accessory === option.id}
                  disabled={!open}
                  title={open ? option.description : LOCKED_ACCESSORIES[option.id]}
                  onClick={() => open && update('accessory', option.id)}
                >
                  {open ? option.label : `🔒 ${option.label}`}
                </button>
              );
            })}
          </div>
          <p className="muted" style={{ marginTop: '0.4rem' }}>
            {accessoryUnlocked(avatar.accessory, unlockedAccessories)
              ? ACCESSORY_OPTIONS.find((o) => o.id === avatar.accessory)?.description
              : LOCKED_ACCESSORIES[avatar.accessory]}
          </p>
          {ACCESSORY_OPTIONS.some((o) => !accessoryUnlocked(o.id, unlockedAccessories)) && (
            <p className="muted" style={{ marginTop: '0.2rem' }}>
              🔒 Wat op slot staat, verdien je met een missie.
            </p>
          )}
        </div>

        {/* Echte foto van Mats */}
        <div className="card">
          <h3>📸 Echte foto van Mats</h3>
          {photoAvailable === null && <p className="muted">Bezig met controleren…</p>}
          {photoAvailable === false && (
            <>
              <p>
                Er staat nog geen foto in de app. De avatar gebruikt daarom het getekende
                placeholder-gezicht.
              </p>
              <p className="muted">
                Zet een foto in de repository op:
                <br />
                <code>public/{MATS_REFERENCE_PHOTO}</code>
                <br />
                Vierkant formaat werkt het mooist (bijvoorbeeld 512×512). Na de volgende build
                verschijnt de schakelaar hier vanzelf.
              </p>
            </>
          )}
          {photoAvailable === true && (
            <>
              <p>De foto is gevonden. Je kunt hem op het gezicht van de avatar zetten.</p>
              <div className="choice-row">
                <button
                  type="button"
                  className="choice"
                  data-selected={avatar.usePhotoFace}
                  onClick={() => update('usePhotoFace', true)}
                >
                  Foto gebruiken
                </button>
                <button
                  type="button"
                  className="choice"
                  data-selected={!avatar.usePhotoFace}
                  onClick={() => update('usePhotoFace', false)}
                >
                  Getekend gezicht
                </button>
              </div>
            </>
          )}
        </div>

        <Button variant="primary" big block icon="✔" onClick={() => goTo('start')}>
          Klaar
        </Button>
      </div>
    </div>
  );
}

function ColorPicker({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly ColorOption[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="field">
      <label>{label}</label>
      <div className="swatches">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            className="swatch"
            style={{ background: option.value }}
            data-selected={value === option.value}
            aria-label={option.label}
            title={option.label}
            onClick={() => onChange(option.value)}
          />
        ))}
      </div>
    </div>
  );
}
