# CURVAS · presets do Editor de Curvas do dono (cubic-bezier x1,y1,x2,y2) + clássicas · v1 · 06/12/2026 · orquestrador
# É a fonte única das curvas: análise (planos/movimentos) e motor (motor-3d) usam os mesmos nomes.
import numpy as np
def curvas():
    c = {}
    c['linear'] = lambda x: x
    c['sine_inout'] = lambda x: -(np.cos(np.pi * x) - 1) / 2
    c['quad_inout'] = lambda x: np.where(x < .5, 2 * x * x, 1 - (-2 * x + 2) ** 2 / 2)
    c['cubic_inout'] = lambda x: np.where(x < .5, 4 * x ** 3, 1 - (-2 * x + 2) ** 3 / 2)
    c['expo_inout'] = lambda x: np.where(x < .5, 2 ** (20 * x - 10) / 2, (2 - 2 ** (-20 * x + 10)) / 2)
    c['sine_out'] = lambda x: np.sin(np.pi * x / 2)
    c['quad_out'] = lambda x: 1 - (1 - x) ** 2
    c['cubic_out'] = lambda x: 1 - (1 - x) ** 3
    c['expo_out'] = lambda x: 1 - 2 ** (-10 * x)
    c['quad_in'] = lambda x: x * x
    c['cubic_in'] = lambda x: x ** 3
    c['back_out'] = lambda x: 1 + 2.70158 * (x - 1) ** 3 + 1.70158 * (x - 1) ** 2
    return c
C = curvas()
# presets do Editor de Curvas do dono (cubic-bezier x1,y1,x2,y2) — os mesmos nomes da biblioteca de movimento
def bez(x1, y1, x2, y2):
    def f(x):
        x = np.asarray(x, float); lo = np.zeros_like(x); hi = np.ones_like(x)
        for _ in range(40):
            m = (lo + hi) / 2; u = 1 - m; bx = 3 * u * u * m * x1 + 3 * u * m * m * x2 + m ** 3
            lo = np.where(bx < x, m, lo); hi = np.where(bx < x, hi, m)
        m = (lo + hi) / 2; u = 1 - m; return 3 * u * u * m * y1 + 3 * u * m * m * y2 + m ** 3
    return f
EDITOR = {'pico': (.825, 0, .15, 1), 'pico_suave': (.695, 0, .29, 1), 'arranque_tardio': (1, 0, .75, 1), 'freio_longo': (.35, 0, 0, 1),
          'geo_all_day': (.37, 0, .33, .98), 'easy_ease': (1 / 3, 0, 2 / 3, 1), 'suave': (.4, 0, .2, 1), 'ease_in': (.42, 0, 1, 1), 'ease_out': (0, 0, .58, 1),
          'estalo': (.16, 1, .3, 1), 'passa_e_volta': (.34, 1.56, .64, 1)}
C = {'linear': lambda x: x, **{k: bez(*v) for k, v in EDITOR.items()}}
