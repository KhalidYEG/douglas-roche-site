---
layout: layout.njk
---

<p><a href="/books/" style="color:#5c6470; text-decoration:none;">&larr; Back to All Books</a></p>

<article style="display:flex; flex-wrap:wrap; gap:2rem; align-items:flex-start; margin-top:1.5rem;">
  {% if cover %}
    <img src="{{ cover }}" alt="Cover of {{ title }}" 
         style="width:220px; height:auto; border-radius:4px; box-shadow:0 4px 12px rgba(0,0,0,0.1);" />
  {% endif %}
  <div style="flex:1; min-width:280px;">
    <h1 style="margin-top:0; margin-bottom:0.4rem;">{{ title }}</h1>
    <p style="color:#5c6470; margin-top:0;">
      {% if publisher %}{{ publisher }}{% endif %}{% if year %} ({{ year }}){% endif %}
      {% if isbn %} &bull; ISBN: {{ isbn }}{% endif %}
    </p>

    {% if buyUrl %}
      <p style="margin:1.25rem 0;">
        <a href="{{ buyUrl }}" target="_blank" rel="noopener" 
           style="display:inline-block; background:#8b2635; color:#fff; padding:0.6rem 1.2rem; border-radius:4px; text-decoration:none; font-weight:500;">
          Order / Publisher Details
        </a>
      </p>
    {% endif %}

    <div style="margin-top:1.5rem;">
      {{ content | safe }}
    </div>
  </div>
</article>
