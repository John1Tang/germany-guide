# -*- coding: utf-8 -*-
"""Helpers to expand compact family tuples into bilingual 2–3 sentence entries."""

def expand(name, origin_de, origin_en, sents_de, sents_en, source=None, source_label=None):
    """sents_* must be a list of at least 2 sentences (without trailing spaces issues)."""
    assert len(sents_de) >= 2 and len(sents_en) >= 2, name
    d = {
        "name": name,
        "originDe": origin_de,
        "originEn": origin_en,
        "aboutDe": " ".join(sents_de),
        "aboutEn": " ".join(sents_en),
    }
    if source:
        d["source"] = source
        d["sourceLabel"] = source_label or source
    return d

def sentences_ok(text):
    # rough: count . ! ? that end sentences
    import re
    return len(re.findall(r'[.!?]。', text)) + len(re.findall(r'[.!?]', text))
