==========================
Customizing the appearance
==========================

The banner is a fixed bar at the bottom of the viewport; after a decision it
is replaced by a single button in the bottom right corner. The embedding
notices use the same colors.

Change the colors by setting a few CSS custom properties in your own
stylesheet:

.. code-block:: css

    .f3cc {
      --f3cc-background: #1e293b;
      --f3cc-foreground: #ffffff;
      --f3cc-button-background: #475569;
      --f3cc-button-foreground: #ffffff;
      --f3cc-accept-background: #22c55e;
      --f3cc-accept-foreground: #000000;
    }

``--f3cc-background`` / ``--f3cc-foreground``
   The banner's and the embedding notices' colors. Defaults: ``#e9e9e9`` and
   ``#000``.

``--f3cc-button-background`` / ``--f3cc-button-foreground``
   The buttons' colors. Defaults: ``#cbcbcb`` and the value of
   ``--f3cc-foreground``.

``--f3cc-accept-background`` / ``--f3cc-accept-foreground``
   The accept button's colors. Defaults: ``#90f690`` and the value of
   ``--f3cc-button-foreground``.

If you change one of the colors you should probably set all of them to keep
the contrast sufficient.

For other changes, use the class names; the styles of the package all start
with ``.f3cc``:

.. code-block:: text

    .f3cc                     wrapper added to the end of <body>
      .f3cc-banner            the banner
        .f3cc-container
          .f3cc-content
            .f3cc-title
            .f3cc-description
          .f3cc-buttons
            .f3cc-button.accept
            .f3cc-button.reject
      .f3cc-button.modify     the modify button

    .f3cc                     wrapper of an embedding notice
      .f3cc-embed[data-provider]
        .f3cc-description
        .f3cc-button.accept

The banner uses ``z-index: 2000``. The package's font size is ``16px``; the
font family is inherited.
