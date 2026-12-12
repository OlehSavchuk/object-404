// NKVD SPEECH, OPINION & TRADECRAFT SURVEILLANCE BALANCE LAYER
// Makes "watching what you say behind barbed wire" a genuine core gameplay mechanic:
// 1. Any word, joke, song, samizdat action, or dissident opinion the NKVD dislikes raises Підозра (suspicion).
// 2. Casual romance / weekend dates no longer hand out free -suspicion dossier erasures.
// 3. Only deliberate tradecraft (technical cover reports, antenna ground-switches, Soviet double-speak,
//    appeasing Moscow auditors, or sacrificing Sunday passes for supervised overtime) lowers suspicion—
//    making a 0-Interrogation ("Без підвалу НКВС") 28-week run a true test of precision and wit.
(function () {
  "use strict";

  // Explicit sceneId -> { choiceIndex: exactSuspicionDelta } for outspoken / dissident / contraband / cover choices
  const SPEECH_DELTAS = {
    // Prologue & Seasonal Milestones
    prologue_start: { 0: -3, 1: 6, 2: 0 },
    prologue_winter_circle_intro: { 0: 2, 1: 0, 2: 0 },
    milestone_oct_zubov: { 0: -8, 1: 12 },
    milestone_nov_parade: { 0: -3, 1: 6, 2: 4 },

    // Dissident & 312th Battalion Stove Chronicles (Ostap & Chumak)
    ostap_ch_1: { 0: 7, 1: 8, 2: 6 },
    ostap_ch_2: { 0: 7, 1: 9, 2: 0 },
    ostap_ch_3: { 0: 6, 1: 0, 2: 7 },
    ostap_ch_4: { 0: 8, 1: 10, 2: 0 },
    ostap_ch_5: { 0: -6, 1: 6, 2: -3 },
    ostap_ch_6: { 0: 6, 1: 7, 2: 3 },

    // Valeria (only real paper/cover protocols lower dossier suspicion; cosmopolitan French banter does not)
    valeria_ch_1: { 0: 3, 1: -2, 2: 0 },
    valeria_ch_2: { 0: 0, 1: 2, 2: 0 },
    valeria_ch_3: { 0: -3, 1: 0, 2: 2 },
    valeria_ch_4: { 0: -5, 1: 2, 2: -8 },
    valeria_ch_5: { 0: -6, 1: 3, 2: 0 },
    valeria_ch_6: { 0: 4, 1: -4, 2: 5 },

    // Sofiya (Ukrainian memory, Kharkiv UFTI martyrs & banned songs carry real risk; speaking-tube excuse lowers it)
    sofiya_ch_1: { 0: 4, 1: 0, 2: 3 },
    sofiya_ch_2: { 0: -2, 1: 3, 2: 0 },
    sofiya_ch_3: { 0: 0, 1: 0, 2: 6 },
    sofiya_ch_4: { 0: 5, 1: 0, 2: 4 },
    sofiya_ch_5: { 0: 2, 1: -4, 2: 5 },
    sofiya_ch_6: { 0: 3, 1: 6, 2: 0 },

    // Darya (free-Kyiv watchtower promises & Colonel Bolbochan's honor carry risk; disguised guard-post cards lower it)
    darya_ch_1: { 0: 2, 1: 0, 2: 2 },
    darya_ch_2: { 0: 2, 1: -3, 2: 0 },
    darya_ch_3: { 0: 3, 1: -3, 2: 0 },
    darya_ch_4: { 0: 0, 1: 2, 2: 0 },
    darya_ch_5: { 0: 5, 1: 0, 2: 4 },
    darya_ch_6: { 0: 2, 1: 2, 2: 6 },

    // Marta (sharing secret Kyiv Phase-Key & Prague vows carries risk; technical cover demos lower it)
    marta_ch_1: { 0: 0, 1: 3, 2: -3 },
    marta_ch_2: { 0: 7, 1: 0, 2: 5 },
    marta_ch_3: { 0: -4, 1: 0, 2: -4 },
    marta_ch_4: { 0: 0, 1: 0, 2: 3 },
    marta_ch_5: { 0: 0, 1: 0, 2: 2 },
    marta_ch_6: { 0: 3, 1: 6, 2: 2 },

    // Klava (American jazz, London/NY shortwave waveguide, conning Moscow & Junction 19 escape plans carry real heat!)
    klava_ch_1: { 0: 5, 1: 9, 2: 4 },
    klava_ch_2: { 0: 8, 1: 2, 2: 0 },
    klava_ch_3: { 0: 2, 1: 0, 2: 2 },
    klava_ch_4: { 0: 4, 1: 0, 2: 8 },
    klava_ch_5: { 0: 0, 1: 0, 2: 3 },
    klava_ch_6: { 0: 5, 1: 8, 2: 5 },

    // Nino (Georgian toasts over contraband lab wine, inscribing purged Tbilisi family name & samizdat carry risk; erasing board lowers it)
    nino_ch_1: { 0: 5, 1: -2, 2: -4 },
    nino_ch_2: { 0: 3, 1: 0, 2: -3 },
    nino_ch_3: { 0: 3, 1: 6, 2: -4 },
    nino_ch_4: { 0: 8, 1: 6, 2: -5 },
    nino_ch_5: { 0: 5, 1: -3, 2: 0 },
    nino_ch_6: { 0: 4, 1: 2, 2: -2 },

    // Aspirant Gena (gifting purged Kravchuk notes & burning Special Section informer blanks carry risk; counter-memo lowers it)
    gena_ch_1: { 0: 2, 1: 0, 2: -2 },
    gena_ch_2: { 0: 2, 1: 6, 2: -2 },
    gena_ch_3: { 0: -3, 1: 0, 2: -4 },
    gena_ch_4: { 0: 7, 1: -5, 2: -4 },
    gena_ch_5: { 0: 3, 1: 2, 2: -2 },
    gena_ch_6: { 0: 4, 1: 3, 2: -2 },

    // Dr. Rajesh (Tagore verses, defying Comintern intelligence, Tehran mail & standing up to Krutov carry real NKVD risk!)
    rajesh_ch_1: { 0: 3, 1: 2, 2: -3 },
    rajesh_ch_2: { 0: 7, 1: 5, 2: -4 },
    rajesh_ch_3: { 0: 3, 1: 6, 2: -3 },
    rajesh_ch_4: { 0: 2, 1: 0, 2: -4 },
    rajesh_ch_5: { 0: 5, 1: 7, 2: -5 },
    rajesh_ch_6: { 0: 5, 1: 6, 2: -3 },

    // Prof. Lev Berger's 6 Seminars (Liberty / open conscience raises NKVD eyes; Protective compartmentalization lowers it)
    lev_seminar_1: { 0: 6, 1: -6 },
    lev_seminar_2: { 0: 8, 1: -6 },
    lev_seminar_3: { 0: 6, 1: -6 },
    lev_seminar_4: { 0: 10, 1: -6 },
    lev_seminar_5: { 0: 10, 1: -6 },
    lev_seminar_6: { 0: 8, 1: -6 },

    // Bubnov & Cat
    bubnov_ch_1: { 0: 2, 1: 6 },
    bubnov_ch_2: { 0: 2, 1: 4 },
    bubnov_ch_3: { 0: -3, 1: 4 },
    bubnov_ch_4: { 0: 3, 1: -2 },

    // Evening Samovar Philosophical Clashes (Openly championing Liberty before witnesses raises suspicion; Order lowers it)
    clash_valeria_klava: { 0: -7, 1: 9, 2: 2 },
    clash_sofiya_marta: { 0: 6, 1: -5, 2: 0 },
    clash_darya_nino: { 0: -7, 1: 8, 2: 2 },

    // Quests, Catacombs, Banya & Festivals
    quest_varenyky: { 0: -3, 1: 5, 2: 0 },
    quest_ribs: { 0: 4, 1: -2, 2: 9 },
    quest_samizdat: { 0: -2, 1: -5, 2: 9 },
    quest_spirit: { 0: 4, 1: 6, 2: -2 },
    quest_play: { 0: -3, 1: 3, 2: 11 },
    quest_coats: { 0: 2, 1: -3, 2: 8 },
    catacombs_ep_1: { 0: 0, 1: 5, 2: -4 },
    catacombs_ep_3: { 0: 3, 1: 5, 2: -6 },
    catacombs_ep_4: { 0: -3, 1: 3, 2: 7 },
    banya_boys_1: { 0: 0, 1: 5, 2: 0 },
    banya_boys_2: { 0: -6, 1: 0, 2: 8 },
    festival_ukr_christmas: { 0: 6, 1: -4, 2: 9 },
    festival_maslianytsia: { 0: 0, 1: 2, 2: 9 },
    festival_ivana_kupala: { 0: 2, 1: 0, 2: 6 },

    // Lend-Lease, 1942 VOA/BBC Shortwave & Underground Noir Bar
    event_lend_lease_america: { 0: 6, 1: 2, 2: -8 },
    event_voa_bbc_1943: { 0: 9, 1: 7, 2: -7 },
    event_theater_national_dress: { 0: 0, 1: 4, 2: 4, 3: 5, 4: -4 }
  };

  function patchChoiceList(sceneId, list) {
    if (!Array.isArray(list)) return list;
    const explicit = SPEECH_DELTAS[sceneId];
    const isDate = sceneId.startsWith("date_");
    const isValeriaDate = sceneId.startsWith("date_valeria_");

    return list.map((ch, idx) => {
      if (!ch || typeof ch !== "object") return ch;
      const eff = Object.assign({}, ch.effects || {});

      if (explicit && Object.prototype.hasOwnProperty.call(explicit, idx)) {
        eff.suspicion = explicit[idx];
      } else if (isDate) {
        // Weekend dates shouldn't hand out free NKVD dossier erasures just for eating ice cream or skating;
        // at most a subtle -1% when charming Major Valeria herself, while reckless anti-regime remarks on dates keep any +suspicion.
        if (typeof eff.suspicion === "number" && eff.suspicion < 0) {
          eff.suspicion = isValeriaDate ? -1 : 0;
        }
      }

      return Object.assign({}, ch, { effects: eff });
    });
  }

  const scenes = window.STORY_SCENES || {};
  Object.keys(scenes).forEach((id) => {
    const sc = scenes[id];
    if (!sc || !sc.choices) return;
    const origChoices = sc.choices;
    if (typeof origChoices === "function") {
      sc.choices = function (st) {
        return patchChoiceList(id, origChoices(st));
      };
    } else if (Array.isArray(origChoices)) {
      sc.choices = patchChoiceList(id, origChoices);
    }
  });
})();
