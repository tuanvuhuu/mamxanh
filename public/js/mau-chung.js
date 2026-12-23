/* Khung chung cho các mẫu tặng của Mầm Xanh Preschool:
   hồ sơ trường dùng chung (tên, logo, địa chỉ, hotline), thu nhỏ bản xem, xuất PNG/PDF,
   cổng nhận số Zalo trước khi tải và gửi thông tin khách về máy chủ. */
(function(){
  var LEAD = { url: 'https://itqpoqksprebkwuyprxr.supabase.co/rest/v1/os_khach', key: 'sb_publishable_YEFpX7r1GEzsaenztqQsWw_PHw2uQXM' };
  var KP = 'rmonos-truong', KZ = 'rmonos-zalo';
  function get(k){ try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch(e){ return null; } }
  function put(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
  function esc(t){ return String(t == null ? '' : t).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function load(src){ return new Promise(function(ok, no){ if (document.querySelector('script[src="' + src + '"]')) { var t = setInterval(function(){ if (window.html2canvas && /html2canvas/.test(src) || window.jspdf && /jspdf/.test(src) || window.docx && /docx/.test(src)) { clearInterval(t); ok(); } }, 100); setTimeout(function(){ clearInterval(t); ok(); }, 15000); return; } var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  var LIB = {
    h2c: 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js',
    pdf: 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'
  };

  /* Logo mẫu Sư Tử Bé: khách chưa tải logo thì file tải xuống tự mang logo này, không bao giờ để trống (chị Hằng chốt 17/11/2026).
     Logo mẫu không lưu vào máy khách, không dùng để kích hoạt mã, không làm logo mờ cấp phép. */
  /* Bản xem hiện logo minh hoạ Sư Tử Bé; file tải xuống (ảnh, PDF, Word) tự đổi sang logo RMON Ready for future (chị Hằng chốt 17/11/2026) */
  var LOGO_TAI = 'data:image/png;base64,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';
  function logoTai(){ return coLogo() ? P.logo : LOGO_TAI; }
  var LOGO_MAU = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEACAYAAABccqhmAAAABmJLR0QA/wD/AP+gvaeTAAAgAElEQVR4nO2dd3xdV5Xvf2ufc25Vs2RbLpJcUuzEiWU7TqEGOwklTIZhIJAQyDAzTHBJ5g0MvKEGw/CBgcc8JgMuySSPGQKhJJSQBilO78aW7DiOHcdFkosUF0n36rZzzl7vj2s7LrpVp16f7+fjjz/WPWfvn67PXmftstYiBPiCTcumtJus/ALAO9zWUoKXmJWPz1+za5fbQgJKQ24LCCjNxqVtH5CgnwFodltLmRwA4bp5q3ofdltIQHGE2wICitO1tO2TEnSvjwY/AIwH44GuJe1/57aQgOIEBsDDdC9r/wJAPwWgua2lClQQbu9a1v45t4UEFCaYAniUDUvblxPwY7d1WALh8/NW9f7QbRkBpxIYAA+yYWnbJwh0Zw15aExEn+5c1fNTt4UEnEhgAErw4vKpLZqBs0kRs4ipFeA6ADGA6whiCCxHIGgEEn1QxDZEM1s7f9A/Um1/XcumLgKLP/nU7S9GjoDLO1f3Pl1tA5uXTagzKHY2WM4CMBWS4yARZ8hGgJIAUgAlmbifTbk1bNDWOXf0HbL216gtAgNwHAzQxiXtcwBazMSLjmy5TaiiqV0MPAXQWtM0Hl94296ecm7qXtI6kSm0AcCUKvr0A/s1UubPWbVrfzkXr18+YxqxsYiYFwN4N0DTqujzTQDPArwWQqztXNnzKgFcRTs1SWAAAKy7YUqHqqjXAvwZAGfa0MWrAP2UOPuTzjX9A6NdwCsgugfa/wjGFTb07yF47bYDfe/92N0wR/t049KOcRK4GuDrbTrz0AvwXSxxx/xb+163oX1fcVobgPVLOy4XkF8GaJFD34VOwN0s6DvzVvZsPv6D7iUd/8jEtzigwXUYuHH+6t6Vx/9s441t55sGfZkIH3Vo+sNgXktQvtO5ZvdaB/rzJKelAehe1vZ+ZloB4GKXJEgQ7iWJmzvX9L6yedn0STqbWwA0uaTHaYYNU8xeeNvufZuWts2VTN9iwl+69TwS0fMMXnE6Hlw6rQxA15K2qSB8F6BPua3lCAaIV7EUU4j4o26LcRIG3wUSrxPzlwGE3NaTh++XQrtxwcqdu91W4hSnhQHIL+513MTE3wEQd1tPgKdJMvClk6cotUrNG4AXbjqzIWpkb2fgare1BPgHYtxLRH87d3XPYbe12ElNG4CNN7adL03cV+X2UUDATgi66uQF21qiZg1A9/K2i6WkBwhocVtLgK85DKK/nLeq5xm3hdhBrRw1PYENS6d9kCU9Hgz+AAsYB+Y/bfhs25VuC7GDmvMA1i9tu1SA/ggg4raWgJoiIwTeN3dl71NuC7GSmjIA+Tk/PQlgnNtarIVr7b/KrwyDxXvmrdm9wW0hVlEzT9Wmz8xoNTVjA4DJbmsJqGn2SFWfv+BH+990W4gV1MQaAK+AMEPGncHgD3CAqcJQf/nrq6G4LcQKasIAdPe3f6X2g2gCvAMtnjW+/V/cVmEFvp8CdC3vmAPJG2owfj7A2xhC4QVzf9y3yW0hY8HXHgADBIkfBYM/wAVUadJK9vlL1NcGoHtJxycBXuS2joDTlnd1LWn7hNsixoJvrde6Gy7QVGVgK4AZbmsJOK3Zcbi1d9aiFTDcFlINvvUAFOXNTwSDP8ADzGza3/Zxt0VUiy8NAK+AEOCaWIUN8D9E9BVe4c+x5EvRG9/sWMTAOW7rCAg4wrld+9ve7baIavClAZCSr3dbQ0DA8ZDwTJapivDdImD3F1rjPBLaD6DObS0BAccxbJjm5IW37U25LaQSfOcBcEp7XzD4AzxIg6Yol7stolJUtwVUDNNityV4ESKCoggIRUBRFAghIASBBEGQAAkCEUHQEaeP8vcAADMfK5UhmcHMYMmQLPN/S4aUEqZpQpoSpinz9wSczCIAf3BbRCX4zwDkv+TTFiKCqipQVAWqqkJVBRQ1P+DH0ubRyaBS5qxQSgnTkDAME4ZhwDRMGIZ5WhsGCfju5eSrNYB1N0wZryrKgN90jwUhCKqmQtM0aJoKTVM9+9szGKYhoesG9JwOQzdgmtJtWU7CWSEnXLxyz0G3hZSLrzyAkKacK6VXH3+LICCkadBCGkIhDarmn6hTQt47UVUF0WgYAGCaErmcjlw2h1xOr/WqfBQyldn5WoT+wFcGwGSeRTU4/okI4XAI4UgIWkg9NjevBRRFIBoNIxoNg5mh5wxkMlnkcjpY1p41IPCswADYBIFmua3BKogI4UgI4XAIoZDmWbfeSogIobCGUFgDGMjldGQzOWSzuRpaO/DXM+orA8ASU/z+clRVBeFI/o1Iwue/zFggHDMGcY4hm8khk87A0EctGuwfBKa6LaESfGUAiLjej69KIkIkEkIkFoGq+mdO7xSC6Ng0wdBNZNJZpDMZX64XMHO92xoqwVcGACBfHQASQiASDSEai4xpm+50QtUU1GkxxOoiyKRzSKcykNI/OwkECgyAjcTcFlAOiiIQjUXzK+H+c1g8gRACsXgE0VgY2XQOI6k0pC+2FNlXxWf9ZgCybgsohhCEaCyKWCwSDHyLICJEYmFEomGkM1mkkmlPewQEpN3WUAmeeUzX3TBlvFDEHCKcTaBZYEzNl/LmOECNBCSZcC4YE9zWejIkCPF4FNFoMPDthpmRSWUxkkp7dBuRBgi8hYE6gIcAGgEwwkAfiLcpRFvTkJu9cljItce1+wut8XxgDy0CYzGAc93SUi0EQiQaQqwuGszxHYYlY2QkhUwqB3ZstdCyCk0M4FWA1oLl44aUf3IritBRA8ArIDa+2bFISr6egL/2c1RfKKQhXh8LVvVdxjBMjCRS+VOGvoUSBP4tWPx07qTdT9AKODbHccQA8AqIrv6OjwjwN/2eyUcIQrwujkg05LaUgOPIZnJIJlKeXh8oBwbeIND3D7f2/D8nEo3aagAYoO4lHZ8E8TdrIYFnOBJCXX0scPc9CkvGSDKFdNrTa8XlsoOZb563pu8usvFEhG0GoGv51LNJipUM+C5JwskIRaC+Pp4/whrgeXI5HYmhEd97AwDAjKdIoWXzVvZstqN9yw0Ar4Do7m//CoCb/Vqxh4QCrWkcQuPGI1wXR7SxAaQbYCMHMzEEc/gQ2PRlGviahRQVSmMzlLpGkBoCNA2poSFkkyPIHT4AffAwWPr2mLFOoG/Mbe35ntXrA5YagPU3TZogDO2nAN5vZbtOoI1rQdM58xCfcRZibdNASpEjEswwDvYjt3cXMju3wDiw30mpAUdQx09GZOY5CE3pgNo8CSgSKMKGgdSeXUjueh1Dm7ugDx5yVKs18FqN1OvmrNpl2QNnmQHYsGzqPGLxoK9KdBOh/ozZaLnkUsTbZxZ9gIphDh7AyMYXkN2+Gcz+dzu9DAkF4TPPQ/z8i6A0ja+uEWaM9OzAgecfR3LHVqsl2s0eBXzl+av7NlrRmCUGYP3StksF6F4AjVa0Vxxr9mIjk6Zgyvv+GtGp0yxRBQBm4jCSzz+CbO8blrUZ8BbhjrNQ/7bLIeqaLGsz1bsL+x7+HTL9ey1r0wEGhcCH5q7sfWqsDY15JG1YOu2DBHkPgMhY23ICEgIT3nk5xr/9MpBNq/mZ7a8g8dzDYL0mVqNdh7Qw6t/5PkRmzrGlfZYm3nzmMRx47jGwfxYOMyz5I/Nv7XtwLI2MyQB0L516CUM8mj+y632UcATtH/kbxKefaXtf5tBBHP7TryETg7b3NToEJRaHqG+CCEdB4QhEOAYRiQAkQEIBqfk1Wjb0/AIZS8hMBjKbAmfzf8vEEMzUCNyKzVUaxqHpvR+D0thse1/Jna+j7zf/AzPnG8OdBtF7563qeabaBqo2AN1L2s9jwlMAxlXbhpOosTpMu+YfEJk0xbE+ZTqJwT/+CsahAfs6IYLS2AKtuRVqy0Qo4yZAbRgHUd8AEtbEerE0IBPDMIYPwzw0AOPQAPRDAzCHDgI2ZvJRmyei6QPXQESce79k9u/B7l/eDiOVdKzPMTIkpbx0wa17uqu5uSoDsOGfpjdR1lzvl8M9IhzBjOs+i8ikNsf7lpkUDt9/J8wha1adSajQJrVBa23P/z1hMkgLW9J2pbCegz6wB3r/Huj7e6D391m21abUj8O4qz4JEXX+tHh6Xx923XUrZDbjeN/VQECPmuP5c+7oq/ghq9gAMEDdy9p/A8aHK73XFYjQ8dG/Rf1Z7p1ANocO4tC9/w3Wc1Xdr8TqEeo4C6H2mQhNmX7MdfcarOeQ27cbub4dyO3aCjM9UlU7pIXR/KFPO+L2F2L49c3oved/bPVwLOa+ztW9H6r01GDFBqB7Scc/MvEtld7nFi0XX4pJl/2F2zKQ2f4Khp+8r+zrRSSO8IxZiMw8B1pre9VblK7BDL2/F5kdW5Dd+Rpkpvxgt4ZFf2nbgl8l7H/0Dzj40tNuyygf5pvmren7cSW3VPRUbVo2pd1k5VW/RPGFGptwxg1fhNC8Ebgz9PCvi28REiE0ZRois+YjPP1sENVIzAEzcnt3I7N1AzK7thZ9q4baZqLpfR93VF4hpKFj+60/gG7R9M0BUlKo5y5YuXN3uTdUtEpkQrnFL4MfAFrf+1eeGfwAUPe2K5Dr23nKYSHSwojMmov4nIWW7nF7BiKEpk5HaOp01CUGMbJ5HTLbuk+ZEpFQ0PCO97km82SEqmHS5Veh9zf/47aUcomRqf8AwNXl3lB2MHv3srb3g+nbVUtzmEjrFEy+7CpPuc4iHIVMDB7bFRDROsTnvyPv8nacDQr54ijFmKBwBOG2mYieswAiHIVxeABs5GP5I2fNReSs892WeALhlglIbN8MI5lwW0pZENG5n72g6blb/zy0o5zry/YxmfH1MSlzmJaLLvXU4D9K7PyLIcJRxBe8Ey1X34DY3EsgXFrFdxMRiiA29xK0fGwZ6i+5AiISR/z8i9yWdSpEaLnw3W6rqAgS/K2yry3novVLOy4X4EfGpMpBRCiMWf/4dYiQNwcWG7pnV/LdwsvfidRz2HrLtyD9c0AIILl43qo9j5e6rCwPQEB+2RJRDlF/xmzPDn4Ann3Q3cTL34nQQqibebbbMiqCWHylnOtKGoBNN7SfAdAiS1Q5RHyG/Ud9A04v6qaf5baEimDgso1LO2aWuq6kATBU+pSX0oeXQ8zCCL+AAACWRo06BEnm60pdVNQAMEDE/ClLZdkNEULN7pYO8M3ZsYCyCbdM8OSiclEIJcduUQOw6ca28wCUdCO8RLy5uXg2Hwfw2WMSUAakaoiPc+9ocpWctfGG6bOLXVDcAzCEr+b+iqog3uKL4MQAH1LX3OS7OhCmai4u9nlxA0DsGwNARGhsrIfi4dXkAH8jNA31jXUgH00FiKl6AwDgHdbKsY+6+hgUVVQdcRcQUArWdaiqgro6XxSpzkP8zmIfFzQAm/++rRnwXiHO0QhHQohE8/v+7KfDGgG+gnP5/ACRWNg/NSIYrUfG8qgUNAC5sFJ08cArCCFQV/+WRZaZVOAFBFiOzGUgs29V/q5viEMo/ojWNCIoeIihyG8gfXH0qb4hfkqpLmPwgGt6AmoTc/DEat5CCNTX+2QqwGJWoY+KGACeaJMcy4hER3fF9P5eV/QE1C76/lOfqVA4hEjEu0fOj8KSC07lCxoAAnk67l8IgXhddNTPcn27HNcTUNvk9uwc9efx+qjni8WyoPpCnxU2AIyCN3mBYlV6c/t2QWaqy0cXEHAyMp1Cbn/PqJ+dvAblRYi5cgMgAc/6NqGQhnCkSKYfKZHZ/oqTkgJqmMz2TUCRgiHhSAhayN3Tp8VgYHRXuagHQCg/i6ODEAjxMixu+pWXwTKo4BswNlgaSL/ycsnr6urjIO8eAi/oDhc0AAzyZGWESCxU1nFMcySBzGtdjmgKqF0yr26AmSqdDkxVFYSj3sk/eTwELvgLFPYAZOGb3IIEIRYv6M2cQnLdk1Xnpg8IkJkRjGwov+pWXV0MJLznBTDEcKHPChsAAc+VS43HK1txZT2H5NMP+Km4Q4BXYEbi6Ycgc+VXByJBiMW8l9iVuPBYLjyaSHiqcLpQxLHjvpWQ7X0DqU0v2qIpoHZJbXwB2Z7XK74vGot4bltQsllwLBdWGs1s9VJui1g8UnUUVvLlJ5B+fZPlmgJqk8yOzUj++cmq7iWqbJrqACyZC1qyggag8wf9IwDKrjBiJ4qiIBoZi2vFSD7zEDI7NluoKqAWybzxKhJP3D+maWM0GvZSnMDOhbftLbijVyol2FO2SKqQaCwy5jQ7LE0MP3EfUhtfCNYEAk6FGanu5zH85B9OqdxUMQQvrQUUdWWKmylCybzidiMEIWLV9gozki8/jqFHfxOcFAw4hpkewdAjdyO57gnLXg6RaNgjawG8ttinRY8vmYa5VlXcTYEUjVU/9y9Etud16Hf3Ir7gXYicMw8kvHuKK8A+WBrIvLoBI+ufhtStzSNBRIjEwkgl02VcbRsMLv4SLzmyupa2vwTgQktllQsBLS3jIBT79laVWAOarvoUlLoG2/oI8B5mcgiD9/0UZsq+825SShw6MAR2acpJRM93rup5e7FryvBR+E4LNVVENBK2dfADgDapLRj8pyFKXSPUiW229iGEKB6zYjey9NgtaQCygu8C4EqKnYjNCymkqIhf6Ju8pwEWU3/xIttTyFdzdsUicro07y51UUkDcPHKPQcJuMcyWWWiaartKZhj518cvP1PY0RdE6Ln2VuRWNNUqJob62j064W37S2ZGqusZUqDxLfzEcLOEbbZcopwFLG5F9vaR4D3iXVeAhG29+COC1mDJDF/r5wLyzIAF6zavQXAH8Ysq0yIyPa5U6zzbSDNsykPAhxCaGHEbPYCIpGwo7UEmPm3nWt6y0qIUfZGpVD4ZgCOBNiHwyEIG78wEa1D9JwFtrUf4C+i510IEbUvqw8JcjKNuM4svlHuxWUbgLk/7tsE4D+rllUBtr/9z7/I0/XoA5yFVA2xc+3d6Q6HHdoNYPrhglt7Xi338rINwLobpk1m5o6qhZUJESEUsm9wkhZGZFanbe0H+JPIuQtAmn2DNBwOOZIrgIg7Ni+bPqnc60saAF4B0b2k4x9VRb5GRB8ds8IShCMhW8vrRmfNhQh55px2gEcQoQgiZ8+1rwMCwiH7vQAGrtHZ3NK1pO1GXlF6fBe9YP1NkyZ097c/wMS3AHBkv8xWV4kIsTkL7Ws/wNfE5iwEbFx7CkUcm3Y2gehH3f1tj5TyBgoagK5lUxcJQ+sG8H5bJI4GwdbsqqEpMyDqmmxrP8DfKPXjEJo8zbb2QyHNVu/2VGixzuafNy5vf3ehK0Y1ABuWtn0CLP4EYHKhG+043RwKabZul0RnB3P/gOJEZs+zrW0igqY5Hng2RUo80r2k/ZrRPjzFAHQtabuRQHcCKOqv2DFMQzbOkUQkjtA0X5Q7DHCR8LSzbD0YZOcCd7FumXBX15L2fz75gxMMQPey9i+A6EeV7A5YSchG9z88czaIvBCfHeBlSKgIzShYS3PMhJzaDjwVAuEHXcvaP3f8D4+NiK6lbZ9kxvddkXYkckqx8ex/ZOY5trUdUFtEZpxrW9uqqkC4mTqc8e8blrV/+ug/BQBsXNr2AYB+MhbPfqxrAnYu/inRODSbQz8DaofQ5A4oMftq42ruTAOOQsS4bcNnO64AANF909Q2CfppqexAJVsdoypNs+9LCU2bZev2TkCNQQSt/UzbmtdU1zNQaST4l+tumNIh2KBfARjvtiI7QyZD7TNtazugNgm32ffMeKSQaLOqKD8TABVNGeQERGSbVSSh2Lq3G1CbhKbOsG3RWFVVh88DFORdnlgWV1TFti9Em9Ru6xnvgNqEtBDUVpvWjQi2J7spF0/4InZ+Gdok/y3+7dq5D+te3or9/QcBAJNaW7DwolmYPr3guSxP4Xf9Rwm1tkHf32NL26qiwtBNW9quSIfbAnDUJbIJbWK7bW1bzZYtu/DjH/0WmzbuGPXzuXPPwI03/TVmn+PNKY3f9Z+MNqkN6LanbVVTgPLrjtqGJ6YAqmqTDCJoE6fY07bFPPTgC7hx6X8UHDzndi5AvGUG/vcXb8dDD73guL5S+F3/aGit7bbtHtl55qUSPOEB2PVlKI0tvpj/P/vMJnzv334OKUc/TfG1f/8RrvxI/ij3wL69WH7thzCuqR6XvG2Ow0pHx+/6C0FaCEpDM8yhg5a37XbBnaO47gEQkW0llLSWVlvatZJ0KosffP8XBQfPuZ0Ljg0eAJg4eQo+teR/4Xv/9nOk065kaz8Bv+svhdY80ZZ2hRCO5gksqMNtAYqNVVRVm/7zrOSB+5/HwUPDBT9vbG4+5WfjWlpw8OAwHnzgeZvVlcbv+kuhtNj0DJG9z365uK7AzjLKyrgJtrVtFU8/XXyVaePLL2Jg394TfvbIvb8t614n8Lv+Uqg2PkNeKCHu+hqAYuNcSG089e3jNXbu3Ff085FkAss+dhWuX/45NDU349E//A6P3v97AMDunfsdUlkYv+svhdpg3zOkCAWAblv75eC6AbCvhDJBxOttats6RkZK7wXt7e3Bv33pc6f8fDiRsklV+fhdfylEfeORSBfrU+B4wQNwXYFdoZFKrM72um9WMG5c9VFnzc3ulzXzu/5SkKJCROP2tO366POAAbArVbLwSc2/WbOqPxQz+xzbs7SXxO/6y8Gu+pH2eb8VaHBdgE1fgojYV+nFShZdNr/qe9+z2P3qRn7XXw4iYk+KsGAbEICwyQ8inxiAxYsWYOYZlZ9WPPOsNix6T/WDzyr8rr8c7HqZBB6AjfMgEfZH8Q+hCHzzm3+Hunj5b5lYLIKbb/4bd1NLHcHv+suBbEoS6gEHwH0DYBcU8k/l32nTJ+EHP1yOlpbSc80JE5rwH7fchOkzvBNZ53f9pbDrWfJCklplyYWNK9wUEI9HbZkLhdvPgGZXPLcNTJjQhA9ceTFM08Tu3QPI5U7cH66vj+HDH34Xbl7xaUxt894BJ7/rL4bx5l7k9u6yvmEGUil3QwKpa2m7HTU+ymb8xHG2GID6Sy5HdI69FV/twjBNvPZqzwnx9LPP7fBMAEkp/K7/ZNKvvIzEi49a3i4z48DAYcvbrQTvb5RXi08fNhyJFDvv/Bk47/wZbkupCr/rPwWPhO7agfuTkICAANeoXQNgup9uKaBGMGr3WXLfANi0AsFS2tNwwGkHS5sMgKurb3lcXwNgMMiGlMBsGpa3WbCvjA6ZSAM5HWyYABFIU0GxMERdBHAr6IMESAkDIgwSGiC0/N8QRzahj+qSADMACZY6IHWwNACZAZtZgF0ypqaETKbBqRxYNwBmkKoA4RBEXQQUcabCjl3PkgfGv/sGwC44l7W9D5nRIQcGIVOj9ZUFhkbyGY+a6yBaGmyLeziG0CC0OpBaDyhRkBKquGbTqVcz2MwBZhpsJCD1JCBtDmGVDPNgAubBxOjDJJGGeWAIIhaBmNgAEbE37Rvn7NmqY7cM63G4bgCkZNhxIlJm0tY3enz7QyMw9w+CubgdZ84/zJxIQ2kbD7K4KgwpEZDWBAo3gIQdpx8p70UoYVCoCQIAyww4OwzWD+c9BAvhnAGj7yA4V9rIyFQGclcWamsTxDh7IvYAgLN2GQBbmq0I1w0AF8glN+Z2s/YZADmUgrGvsv1bmTPAu9+ENmPi2LeVSECEmkDhFpBiXy37wt1HQNEIEJ0INjPg7AHI3OCYpwpsmjB63sxPo8q/C0b/YagEiCZ7jIDM2JO3wAvrVK4bAGmTG2TXf5rM6BUP/qOwacLYcwjqtPHVlVMlBSI8ASLSDJDr/3XAUQ8k1gYRnQSZOQiZPQBwNYtmDLPvYIWD/y3M/kFQNAQKW78uYJc3WSiRqpO4vgtglwcgk4UTVY6p3YGhMS3fyHQWcrhCl5IIItwCtXEWRHSiZwb/CZAKEW2F2jgbIjKx4igvmchAjiFLMDPD7B+s+v5imIkhW9qVHpgDuG4A7LKCZipp+eotZ3RIC85uy0PJsq8lNQ6lYRZEbKo3B/7JkAIRnQSl4SyQUr5LLg+W/50UbCOVhcxYu0DJpmHjFCAwAJC2zYPYci9AJqxxBWUmB5glfm8SELEpUOpngoT3i5ucDIkwlIaZELEpJeNe2TTBGYtqBIxY667LxNg8vqJtl3oGHMB1A2DaeGLPGLY20IKzVr1duHhbQoNSNxMiXOVagWcgiPB4KPVnAsWMWEYHWzTIOGOt12cMH7K0veMx7TpgVAGuGwA7raB5qN/iBq37D2N99AeV1BjUhrNAqj8yGpUDKVGo9WeC1NF3LKpd+LO7LQAwDg1Y2t7x2PnyKxfXDYBpowEwDh2wtkELw5ZplMMPpMag1M3wx1y/UoQKpf4MkHpqFuHRvotqsfqwlXn4TUvbOwYD0nR/DcD1J42ZIaW0JT+abrEHQJqaP+FnBdqJZwFIiR8Z/GP7HkzdwCN33o5MytqFq0gshis+9Rko2lgeGQGlfjrMxA6wcZw+zbpwW7Y4DFw/aI8HIKUseYjMCVw3AABgGhIiZL0BMIcOQupZCM2alE4UCwFDI2NvRxGg0HH71UoISv00SxIkKpqKWRe9Df/9tS/C0K1Zs1BUFdev+O4YB/9RBJS66TATbxw7RUhhDaQIsAXeoKizLn2XzGVg2rQGYHgkwtD1KQDs/DKYYQzsLePC8hB11qQvE3VR4KirSgQlPt1St3/GeZ34yOe/ZIlWIsJf3fQFnDl/oSXa8o2qEPGOtwweUT5oaqzNCmFJO0fR+/fYdl7XHPWZd94j8IgBsC9yT+/fY11jioBorr4SDo4MKGp5q2SZiE4GKdaf4Z/77sW47LpPj7mdyz75t1hw+fss0XQ8pEQhIm+VbxfjG8dssERzHawMLNEH+ixr62SMURcAnd/x8YQBGN0aWoPe32Npe6Kl4UT3vdL7xzdAHAkIIiUOEW6xUN2JLLr2elx85Yeqvn/h+67Eoms+Zamm4xGR8cd2O0hTIFqqr+VIIQ3KGHtXNK8AAB08SURBVO4fDX1fr6XtHY+dL71K8IQBMAzTNu9H398H1q2LWCNBUNta8nHpFSIa4lBa3vIgRGyS7Vb/L5behNkXv73i+86+4CJ8aPnnbdH0FgQRfSs9uDK+Hkpj5QE9pCpQ28dbukvDeg7GgIXe4wmNe2sN4Bm3RTCzbRaRpYncPmu9AAqpUGdMhIiWt+BERFAmNEKd0nRswJNWD1LtC2E9ihAKPvbFr2LKGWeVfU/rtBn4+Je+DuFAYlVS48dtDRKUyU1QJzSWbRhFLAxtRivIwp0EAMjt2WFbvL5uGJ7IBkLAk4JUeS0AizfMKydX4GCMJW337bC8TVIUqNPGQ53SAhEJj/rAkiKgNMahzmg94p6+dY2IOJcbPxyN4foV30XTxNaS1za0TMDffPN7iMTGttZRCSd+FwTRUg91ZiuUxjho1GxKBBENQZvaArVjvC0Zl7J9Oy1v8yh6GbkO7IcHTAWfIADoWtb+XjDuB+BMjqVRCIU1NDZZO4c7iojWYfy1N9pbi8mU4MxxKcFCSj40dbQ+hQa1cbbjiz4DPbtx2xdvRDo5euBNOBbHDd+/BZNmnOGoLoBhDG0B5CgvAcngnA7OmcelBNNAqo2zV2Yc+MV/QqbtCQIaHkwim7Uo9qE6csTiA51rdq8VADBvVe/DRPibfHI4dzBs9ABkOgm9374FHSC/Q0DxMERjDKIhCoqEChocoZXv4lrJxI5puO7r34aqnWrnFVXFJ76ywoXBj/wbXWsa/SNBoEgIoiEK0RgDxcP2Dn4Aub27bRv8YEC36HxGtQqI6B861+xei+MXATtX9f4ChC+4pUpKhmnYZ38yO7bY1nalkGb/3L8Qo50RsGWvv0Lc/E5OJrPTvmfFNE1XE4EQ0ec6V/X89Oi/TzCl81b1/pCBG93yBLI5+9yi7K7X7EvvXCGkuBvoc947L8XkM8489u/JZ5yJeYsvd1UThPOpzUaDpYHcrq22tW/nM14CBvDPnat6bjn+h6f4UvNX964E80cBOF61ULcs3PZUZDqF7O7XbWu/bEgAwrWlFgDAg7etxN7tb30Xe7e/jgf/a5WrmkgJ2VcrvgKyu7ZC2phPMpe1Y6pb0qPIgXDtvNW9//fkD0b9xuet6fsdAe8FYNNG6OjkdN3WAInM1i7b2i4bcrfO3LO/vxvP3/e7U37+/B9+i+fuvccVTcdw+bsBgMzWbtvaZmab5v9F15N6mcSieat6fzXahwVNbufq3qcN05zHwENWSCwLBvScjduBe3dBJuzJG1cu5OJDvvm5J/HQHWsKfv7g7avx6vPuHQtx87sBAHP4MHJ7rT0zcjy5nO7o/j8Bjyq6euH8VbufK3RNUZ9r4W17D8xr7f2LI+sCjoycTMbGgh7MGNm8zr72y9TgBtvWvYS7f/DdoqmoWUr8+v98G6+vf8lRbW8JcPd0TOqVl2wNyMlalfasNIeJsWzu6t73nn/7zqIx8SUnXbQCcv7q3pWKrs4G5C8tlTkKetZeK5nZ2gWZtWmLpwy4qpTZY+OVZ57Ez779VejZE40rCXFKMg49m8Wd3/oqNj/3pMMqAWb3zsfLbBqZ1zfZ1wHbu8Z1rBvGXcS52Z1reldTGSOp7FWX82/f2U8Q+8essASSOe8q2QQbOjKv2TfPK0OAo2+6Pz/8EH71vX+FOco5iys/swwf+Pslp/zc1A388rv/ivWP/tEhlUfe/i6WykpvWQ827HvustmcI2nASWBf55r+srOYlD3p2rS0ba4E3eFEABGBELax3ptxqB/Rc+aDFHfyoZDWeKRIZ2mkaWL/7p0IR2NQ1PL15jIZ3Lf6Fjz285+MurD67o9eg0XXfAods+cgl8mgZ8vmEz5nZmx54VkkDh/CGXMXVNz3QO9uxBsay073xWYanLMvAWfRvvUchp/4g60GIDWStjXq9TguWrqw8Xdr1g2XZQTKNgA3XNh4GwHnjElamZimRDQWsSShxWiwYUCEItBa22xpvxSkRstK+nlwbx9Wf34Znvr1XXjx/ntR39yCyTPPLHlf37at+J+b/wWvr3951M8vu+7TuOL6vz/277MW5A8A7dx0qme0d/s2bH7+KbTPnoOG5tKhy+sf/RN+8tUv4rl770HX449g1oUXI1bfUPI+1ofAeqLkdXaQ2vQCcr3bbWufJSOZcGzaKUCYtGbd8K/LubgsA7D+sx3nCsJ/VHd+lSu+jQGoigLVkhRUo2Mc7Ef0nAUgByLeToUgQgWOvh7Hfatuwe7N+Xmpoeew5YVnsG/HdrROm466pnGnXL9n+zb88Y41eOC/foyRoVPXbIkIH7zhRrz76mtP+Wzm3HmIxOPYvuHURdLU8BDWPfwgDu3bi6bWSagfxRDs3/kGfv/jf8dT9/wChp5f7MokkxgZGsJ577y05O8qM/2AdP6QjNSzSDx+r63l5DPpLHIOzP+PY/bShY2/KccLKGuEEfHXqnf9K7cZBCCdziJSZrhtNchsGqnu5xFfWPrhtBo2Evm1gBJpwJKDp9Y12PLCs9jywrOYPPNMTD3rbIRjdUgcPIDebVtweP++gm1p4TA+tPxzmH9Z4ew+7/irqxGtq8e9K38I46QTaywlNqx9GBvWPozmSVPQdvZs1LeMRzaVxJ5tW7Fv5xtl/w6nwIZ7b/+u52w9+AMAmTGUPKsSYkFfAvDJkheWumD9TZMmCEPb40ak4LiWRqhjraRbBFJUNH/0Bih1jbb1UQgRm3Kk8EdhNqx9GPf8+3fH3NekGWfg4//7a5jYMb2s6/t378Svvvev6N899pDYj/7zlzF/8XuLXiMzb0KmCxsvu5CJQRy857/Ao0UhWoSuGxg8ZE+dyhLkDNOcuvC2vUVD/UuOrmULm/8BwActlVYmBELIhmqvx2AJTiUQnuHI0saJXZuZfDqwIusck2ecgeZJk7F9wzqYVSRMISHwtqs+jGu/9I1R3fZC1DWNw4LL34/MSBJ7Xq/uXHwoEsWH/9cXSw5+sISZ6nVlB2D4qfthDNqbCiM1knYr+49Cith968vDoy8EHb2oVCtLFjasBDDFUmllYpgGolH7FgMBwBg8AK21HUpD6Tm5pbAEhFpyMXDyzDMx99LFGBzox4G+8kKaiQhnX3ARrvnSzbjgig9UldlHUVXMuvASzLrobRgc6C86vTiZc9/+Llz31W9h5tx5Ja+VuQPgnD3Vd4uR69uBkfVP2dqHlBKJ4bGnka8WAlrWrBu+o8Q1hVm/fMY0IY1dliurgFhdFPG4vZFioq4RLR/5B5Dq8CyHFKgNZ5cdHLRv5xt4+cH7sHXdCxgcOPGAFxFhYsd0nL3wIlxwxZWY0N5hqdSBnt1Y/+hD2Pryi3izd/cpW4vjWidh1oWX4ML3/0X5OQWkDmN4q+NvfzZ0HPzt7bYfCx9JppGyuFhppZAq2zt/tKdgeuOiBqBrafvfAvh/tigrExKElvFNtnoBABA7/2LUXbTY1j5Gg7T6fEWgCkkcPoShgQFIaSIUiaB58lSEItanFx+NXCaNQ/v2IpfJQAgFTa2to+5KlMJM7nRl8S/x4qNIv1LUMx4zzIyDBwbdLwHOdP28NT13Fvq4xC4AL3K7Oi1LRjadQyRm344AjpwDD0+bBa11qq39nAzrCcjMmxXnCKwf14z6cc226SpGKBIdc+YgmRlwZfDr/b1IOxAPkkln3R/8AEC8CEBBA1Bqa+/d1iuqnFQqY38UFTOGnvgDWHdhLzq9H5xzZaXYFTg3BJm2uHJzGUg9i6En7rP/KDYDqRHH02kU4j3FPixoALq/0BoHyNqJZJWYpol02v4vVCYHkXjuT7b3cyoMM9UDNkZP1llLsJGEmepxpQxW8tk/QibtX3BMpzOQRaIuHWZ6fiyPTmEPIB2Z5UrmygKkUhlHqqlmtr+CzDYXgoVYHpkT164nwHoCZnKXK2G/6dc2IPPGq7b3w8xIpdxd+DsJMhNqwfPjBQ2AlOZs2yRVgTQlMikbcwUcR+K5h2EccP5gCphhjuyGzLoTFGMnMnsQ5sguV/b79Tf3Ivn8o470lU5lIU0PzP2PQyii4FguaAAEkSt7/8UYSaUdca3YNDD02G8hMy5YcmbIVB9kyr7KtI7i8u8j0ykMP/Y7W0/7HetLSq+9/Y9ScCwX9gBAzpWGKROWjFTSmcUVMzmMoUd/Y2uQSDFk9iDMxOtgw73kJWOFzQzMxHbXPJq8Ib8H5ogz06pUMuONlf+TYS5YcaegASCw5wwAjqQMcyiuGnp/LxJPOrBqXIBjAyi9382aLZXDJmR6H8zhbWDTpTciMxJPP2BtefgiGIZhbzq7McCgyg0AM9xNXl8AZkdjq5HZ+RqSLz/uWH+jITMDMAa3QGYGvD0tYIbMHoQxvBUy86arUpIvPebIoh+Q39BIJtKOLFJXScFdgIIHgQSQ9eqvk8vpyGSyiETsPRx0lNSmF0HhCOKdlZfZtgw2IdP7IbMHIULNEJHxnkijDRzRljsMmTngSkz/yYxseBopm0/6HU8mm/VIwc/RIaCgG1bQADAh4YUSxoVIJlIIhTSIMlNOjZWRdU+ChILY+Rc70l9BpA6Z6c+fHgyPA4WajgQUOb1jy2BjBJwbhMwOemaKkn51HUbWO5faXEqJkYQnF/6OwUQFj1wWNgDgJHnnGMApsGSMJFOob3BuqSL50uMgIRCdc6FjfRZGQmYPAtmDgNAgtEaQVgfS6mxM2yjBehKsJyH1IUB6662XfuVlJF58zNE+k4mUlw79jApJrtwAAFR2ZlG3yKRzCEd0hEJORfExEi88CjOVRN2FixzqswykDpk9AGQP5EuTixhIjQJKBKREj5TdqnC6wCbYzOUX8cwM2EiDTfdCW0uR2viC42s1uazuZK7/qiFBBRdkihgAsc0rbl0xEsNJjBvXBKE4562kNr4AMOeNgM1RihXDDDZHRhmsAqRoAGmAEAATSOSNAksTIAakBFgHm7pnXPqSMCP50tojRT2cIx/r75Oj2yQLZnUpaABCWfM1PeSxh3sUpMlIJkbQ0OTsrmVq04swE0NoeM9VrqUXrwwJNrMA3tqq8vAST1mwNJB48gFkdji02n+sYyAxPOJqme9KICm2Ffys2I1dS9v6AZpoiyqLqWuII2pjEtFCaK1taLz8oxARb5S3Pl2QmRSGHrkH+oCj9WsBAOlUxtGt6DGyf97q3smFPiyxWkQFiwp6jZFEypXca3p/Hw7//g7ob+51vO/TFePAfhy6979dGfymYWIk6e1V/+Nh5qJbIkUNADG5ewKmApgZw0NJV45imiMJDN7/c2+UH69xMttfweH773QkrPdkmBlDg0kvH/g5FVF8DJfwAHitxXJsxTRMDA8nXZncsjQw/MxDGF77O8icZ5JB1Ays5zD85H0YfvI+d+Izjsz7TdOVDL9VoxhK0TFcdA2AAepa2v46AWPL/+Qw8boYYnFn8uONhlLXgIZLr4I2yRP5VHyPPrAHw0/cBzNRRpERm0iNpH3l+h9h27zVvbOKXVB8CgAwiH5muSybSY2knS7FdAJmchiHH7wLw88+5EqKsVqBDR3Jlx/H4fvvdHXwZ7M5Pw5+FMsFeJTSR8ak+G+/7RgdXQ8wRimJ7aAIZF7rwsHf3oHcnrFX2DndyPXtwMHf/NexMxduoesGEkPePQBVBBagu0pdVNZGf9eStkdBdJklshxECIFx4xogVGfiBYoR7jgL9ZdcDlHvcAESn2Emh5Fa/xTSr29yWwpMU2Lw8JDnMvyUBeGReat6S5RlKrc4qCK+y5J9ZwCklBgaSqBpXANIuHuoKdvzOnJ7diJ63kWIdV4CoTl/ZsHLyFwGqe7nkX5lnSPZe0rqkRJDg8P+HPz5WJnvlHNd2aOia2n7MwDeMSZVLqGqKpqa620vLlIuIhxFdM4FiJ530WlvCFjPIb1lPVLdz3tm90QyY/hwArqbU8gxQETPd67qKSt2vfwzrIRvgeFGzuwxYxgGhg4n0DjOG0ZAZtMYWf8M0q+uR2zOhYicMx8ifHqdJJTZFNJbNiC9+WV3ci8WgH0++AEAhK+Xf2kFdC3tuAfgj1QlygOEQhoam+o9lOw8D6kaImd3InbeQij1lZfY8hPm8GGkNr+MzLaNYMNb4cRgYGgwgZyHk3uUwa/mre69ptyLKxoK3TdNbWNDbAHgyXyB5aCFNDQ21XnCEzgVgtbahuiZ5yF81nk+CTIqDUsD2d3bkdm6Abk9uz25qcTMGB5M+nzwUwIsz5m3pq/sM9IVj4INS9uXE/DjirV5CE1T0TCuHsKTRiCPCEcRmjEbkRnnIDS5w3thx6VgRm7vbmR2bkFu11bIrHfc/JNhyRgaSkDP+djtB0CMZZ1reldXdE81HXUtbf8NgL+u5l6voGoKGpvqHUspNhZEJI7QtLMQbpuJ0NQZIC3ktqRRkXoW+p6dyPbtRK5nG2Ta+xFzLBmDgwl3z4xYAAF3d67u/VgV91XOhn+a3kRZcz2AyutaewhVVdDQVA9F8b4ROAqRgDpxKkKTO6C1ToXa2ubaToLMZaD374HR34fc/l7ob+7JJxXxCaaZ3+ozDf9oHg0G3jBN7YKFt+2oOEKqar9y/Wc7zhWCnwbgTo1qixBCoKGxDlrIp/NtIigNzdCaJ0JtngileQLUhmaI+kbL1hDYNCATQzCGD8E89CaMwwPQDw7AHD7k7TTlRTB0A0NDCd/u8x+FgYOSxLsuWLV7SzX3j2li2b287WKW9FixvOO+gICGhjqEI950ratFicYh6psgIlGIcBQUjoIiURAJQAgINf/7SiMHSAlmCc6kwNkMZDYNmU7BTA5Dpn2S+qpMspkcEsMj/grrHZ00M10xf03Ps9U2MOaVpQ2fbbuSBP0GgHvhdxYRr4siFot6bpswwCL4SFTfiHcXJCsgLcAfmbu676GxNGLJo969dOolEuJ+AlqsaM9NQmENDY1e3SYMqBbJjOTwiC+y+JbBIAF/2bm69+mxNmTZU75padtcE/QggKlWtekWiqKgoakOquqRyjsBY8I0TAwNJn2XzKMAvcS4snNN7ytWNGbpa27dDVPGK4ryUwI+YGW7bkBEiNfF8olGA2fAt2TSOSQTNTHfB5gfUwztuvNv39lvVZOWP9q8AmJjf/uXGFgBwKmKHbYRCmuob6iDcDmaMKAy8nn7R1xNDGMhOYBu7lzd832y+BilbU911/KpZ0OKHwEoGZPsdYQg1DfEEQrX1i5BrZLL6kgkkr7f4kN+gD7JgpbPW9mz2ab27SOfU7DtWoC+5be8gqMRjoRQVx/zxenB0xEpJZKJVK0s9G0nxtc71/T+0s5OHPFreQXExoGODzLLbwI034k+j/Rs+a9I4sjaQCRYG/AS2UzOF4U6y2AzEX3/0MSeuxatgO3nkx19hHkFRPdAx9vB8lMAXQOgwcn+rUQLqaivj0MJdgpcxTAMJBNp6L6O4sMwwPcSibu3vtnz4MfuhmPbFa69w577XFs0nqErJPNiAi0G4Twr9Fj/zi9OMC1wByklUiNpZNI5P67wMwObwPy4EOKxkbB89O0/7HPldJJnnNjNf9/WrIfFuQQ5CyxmATwVjDiD60DUREAS4HPYg7UKiQixeATRWCQ4QGQzzIx0KotUKu1KFajS8ACBtjBQB+ZBAiVZUBISe0jIbVKK10K63DLnjr5DbiuFlwxAOXQtbX8KwLvc1lEIIQSisQiisXBgCKyGgXQmi9RIGtL07jyfgCc7V/e+x20d5eK3EDhPZ9CUUmIkmUI6lUEsHkEkGhiCscLMyKSzSKUynh74R2HAV8kd/WYAvJ9h4rjtqJGRNCKREGKxKISPcg54ASklMqksUumMR139QpCvqoj4zQAk3BZQCSzz89V0OotIJIxINAxN89tX7iy6biCTziKTyXoxdWBJiHnYbQ2V4KunkRlJX3rUjPxDnc5CVRWEI2FEoqFg5+AILBmZbA6ZdAaG7u+AHSby1UvKVwaABPb68a1wPIZhwkimkBpJIxTWEA6HEA6HfLYcO3aYGbmcjmwmh1xW9+NW3ugw9rotoRJ8ZQAYvJVqZKQwM7KZHLKZHAQRQuEQQhENoZBWswuHzIxcVkcuqyOby/lsbl8uvNVtBZXgKwOgEG2txWdGMiOTyc97CQRVU/IGIaTlcxL42B6Ypjwy6HPI6bov5/WVwKDAANhFTjdfVRXF6cN+jsJg6LoBXTcwciQSUdVUaKoKNaQipGme/e0ZDFOXR/Tr0HM6ZC1a7MJwSJdVJed0C48+SoXpWtr+CoA5butwDcqnM1dVFaqqQFEVqIri+DajlBKGYcI0TBi6CcMwYJhmzb/hi8HAxvmrezvd1lEJvvIAAACEx8GnsQFg5AfcSavlRARFERCKkv9bCAhBICIIRYCIjvwBCAQQjq01MDPA+Tc4c/7fzAxpSkiWYAlIU8KUEtI0T/uBXghiPOa2hkrxnwGQvBZEN7otw2swMwzDBAx/b6P5GRL0uNsaKsV3G9GGlH8C/LXXGnBaMDwSlo+6LaJSfGcAFt62N0Xg37qtIyDgJO52K6R3LPjOAAAABN3ptoSAgOORYF8+k740AHMn9DxOgK+2WwJqms3zV/c95baIavClAaAVkMz0Xbd1BAQgf/7hO1an63YKXxoAANh2sOcuANvd1hFwesPAG4Otfb92W0e1+NYAfOxumMy8wm0dAac3gvE1J7L32oXvTgKeTNfStscAWuy2joDTDwKenLu6d5Ff3X/42QM4ipTiJgC+zgkd4EtyBomlfh78qAUDsODWnlcJ9A23dQScbtDNF6za7fudKN8bAACY29rzPQB/cltHwOkBAw91tvb8H7d1WEFNGABaAUmcux7AHre1BNQ8vaZpXk8r4P0UxWVQEwYAADrX9A8Q4/0ADrutJaBmGZJSXrXwtr0H3BZiFTVjAACgc03vKwR5pV/Shwf4ijQBVy24dU+320KspKYMAAB0rt7zAku+OjACARaSEuCPdK7ufdptIVbj+3MAheha0nYRiB4AMN5tLQG+5jAzXTV/Tc+zbguxg5rzAI4yb03fSxD0HgA73NYS4Fu2myTeUauDH7VsAABg3sqezRk1PB/Ar9zWEuA7fs9h5cJa2OsvRs1OAU5mw9L25QT8G4A6t7UEeBlKEPO/dK7pXe22EieoaQ/geOav7l0pFcyCtxI3GCD+TxB8G01WPfwzJvomgJzbSt6C7zdM47zTZfDjdPIAjmfDZzuuICFXAPR2lyRIgH4nJW5ecGvPq5s+M6PV1IzXADS5pMdpDhPnZneu6R/oXtJ+HhO+CeCvXHwhPUuCvtG5ssd3WX3HymlpAI7StWzqImLxFQYuc+i7yAH0a5PoOyfPLbuWtN0Ioh85oMF1iLHs5Lds1/KOOWB8GcxXAwg5IINBeJQlf2f+mr4nHOjPk5zWBuAom5ZNaTdZ/QTAfwfgbBu6+DMR3QmZ/UXnmv6B0S7gFRDd/e0PAnifDf17BgYemre694OFoug2Lu0YJ4GrAb4ewNutf0Z5N4BfmoTbL1jVd9onlAkMwEn8edm0cwTLxQRaBOJ3gtFaYRMMYCcYTwG0Vqr82IIf95ZVMXb9TZMmCEPbAGBqdeo9DqPPkOb8co/Sdi1pm0pCXAbmxQy8C8CMKp7Z/QA9y8RrFUNZO/e2Xa9VJ742CQxACTYu7RjHQp4NFrMky1aCqAM4/4fFIEiOAJQEYQ9DbjUN3rbwtr1Vn0LcuLz93VLiEYfcYCfJMonF81ftfq7aBtbdMCWmCm0WhDwbjKlH/g/iINkEUBKgJEMmicV+UuQ2kmLb3NU9QWxIEQID4EG6l7Rfw4Sf19AujWTQNfNX99zttpCAE6mVB6ym6FzT+0ti1Ez5MyL6fDD4vUlgADxK55re1SB8Hv5OOSWJ6J86V/Xc4raQgNEJpgAeZ8OStuuI6CcANLe1VEiOCJ/uXNX7C7eFBBQmMAA+IH9wie/yT2QjDxAr13au2b3WbSUBxQmmAD5g/q09j4B5HgDPx6Mz4ymp0Pxg8PuD/w+C4YLsJxS4RAAAAABJRU5ErkJggg==';
  var P = Object.assign({ name: '', logo: '', addr: '', phone: '', mail: '' }, get(KP) || {});
  if (P.logo === LOGO_MAU) P.logo = '';
  function macDinh(){ P.logoMau = !P.logo || P.logo === LOGO_MAU; if (P.logoMau) P.logo = LOGO_MAU; }
  macDinh();
  function coLogo(){ return !!P.logo && !P.logoMau; }
  var subs = [];
  function saveP(){ if (P.logo !== LOGO_MAU) P.logoMau = false; macDinh(); put(KP, Object.assign({}, P, { logo: P.logoMau ? '' : P.logo, logoMau: undefined })); subs.forEach(function(f){ f(P); }); }

  /* ---------- Hồ sơ trường ---------- */
  function profileForm(el, fields){
    fields = fields || ['name', 'logo'];
    var L = { name: ['Tên trường', 'Mầm Xanh Preschool', 1], addr: ['Địa chỉ', 'Số nhà, đường, phường, tỉnh', 0], phone: ['Hotline', '09xx xxx xxx', 0], mail: ['Email hoặc website', 'mamnon@...', 0] };
    el.className = 'ly-form mau-form';
    el.innerHTML = fields.map(function(f){
      if (f === 'logo') return '<div class="field"><span class="lbl">Logo trường <b class="req">*</b></span><label class="ly-up" for="mau-logo"><span id="mau-logo-txt"></span><small>PNG, JPG · máy tự xoá nền trắng</small></label><input id="mau-logo" type="file" accept="image/*" hidden></div>';
      var d = L[f]; return '<div class="field"><label for="mau-' + f + '">' + d[0] + (d[2] ? ' <b class="req">*</b>' : '') + '</label><input id="mau-' + f + '" type="text" placeholder="' + d[1] + '" maxlength="90" value="' + esc(P[f]) + '"></div>';
    }).join('');
    fields.forEach(function(f){
      if (f === 'logo') return;
      el.querySelector('#mau-' + f).addEventListener('input', function(){ if (P.locked && (f === 'name')) return; P[f] = this.value.trim(); saveP(); });
    });
    var lt = el.querySelector('#mau-logo-txt');
    function lbl(){ if (lt) lt.textContent = coLogo() ? 'Đã có logo · bấm để đổi' : 'Đang dùng logo mẫu · bấm để tải logo trường'; }
    lbl(); subs.push(lbl); lamNenCu();
    var fi = el.querySelector('#mau-logo');
    if (fi) fi.addEventListener('change', function(){
      var f = this.files && this.files[0]; if (!f || P.locked) return;
      if (!/^image\//.test(f.type)) { alert('File logo cần là ảnh PNG hoặc JPG.'); return; }
      var r = new FileReader();
      r.onload = function(){ var img = new Image(); img.onload = function(){
        var k = Math.min(1, 600 / Math.max(img.width, img.height)), c = document.createElement('canvas');
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        try { c = xoaNen(c); } catch (e) {}
        shrink(c.toDataURL('image/png'), function(d){ P.logo = d; P.nen = 2; saveP(); });
      }; img.src = r.result; };
      r.readAsDataURL(f);
    });
  }

  /* Xoá nền logo: nền đồng màu nối với mép ảnh (trắng hoặc màu) thành trong suốt, viền mềm; cắt sát chữ/hình */
  function xoaNen(c){
    var x = c.getContext('2d'), w = c.width, h = c.height, D = x.getImageData(0, 0, w, h), a = D.data, n = w * h, i, k;
    var bd = [], tr = 0;
    for (i = 0; i < w; i++) { bd.push(i, (h - 1) * w + i); } for (i = 0; i < h; i++) { bd.push(i * w, i * w + w - 1); }
    var sr = 0, sg = 0, sb = 0, op = 0;
    bd.forEach(function(p){ k = p * 4; if (a[k + 3] < 40) tr++; else { sr += a[k]; sg += a[k + 1]; sb += a[k + 2]; op++; } });
    if (op && tr < bd.length * .3) {
      var R = sr / op, G = sg / op, B = sb / op, near = 0;
      function dist(p){ var q = p * 4; return Math.sqrt(Math.pow(a[q] - R, 2) + Math.pow(a[q + 1] - G, 2) + Math.pow(a[q + 2] - B, 2)); }
      bd.forEach(function(p){ if (a[p * 4 + 3] >= 40 && dist(p) < 45) near++; });
      if (near > op * .7) {
        var T1 = 48, T2 = 120, seen = new Uint8Array(n), st = [];
        bd.forEach(function(p){ if (!seen[p] && dist(p) < T1) { seen[p] = 1; st.push(p); } });
        while (st.length) {
          var p = st.pop(); a[p * 4 + 3] = 0;
          var px = p % w, nb = [px > 0 ? p - 1 : -1, px < w - 1 ? p + 1 : -1, p - w, p + w];
          for (var j = 0; j < 4; j++) { var q = nb[j]; if (q < 0 || q >= n || seen[q]) continue; seen[q] = 1;
            var dq = dist(q); if (dq < T1) st.push(q); else if (dq < T2) a[q * 4 + 3] = Math.min(a[q * 4 + 3], Math.round(255 * (dq - T1) / (T2 - T1))); }
        }
      }
    }
    var x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (i = 0; i < n; i++) if (a[i * 4 + 3] > 24) { var cx = i % w, cy = (i / w) | 0; if (cx < x0) x0 = cx; if (cx > x1) x1 = cx; if (cy < y0) y0 = cy; if (cy > y1) y1 = cy; }
    x.putImageData(D, 0, 0);
    if (x1 < 0) return c;
    var pd = 4; x0 = Math.max(0, x0 - pd); y0 = Math.max(0, y0 - pd); x1 = Math.min(w - 1, x1 + pd); y1 = Math.min(h - 1, y1 + pd);
    var o = document.createElement('canvas'); o.width = x1 - x0 + 1; o.height = y1 - y0 + 1;
    o.getContext('2d').drawImage(c, x0, y0, o.width, o.height, 0, 0, o.width, o.height);
    return o;
  }
  /* logo cũ đã lưu (trước khi có xoá nền): xử lý một lần */
  function lamNenCu(){
    if (!coLogo() || P.nen === 2) return;
    var img = new Image(); img.onload = function(){
      var c = document.createElement('canvas'); c.width = img.width; c.height = img.height; c.getContext('2d').drawImage(img, 0, 0);
      try { var o = xoaNen(c); P.logo = o.toDataURL('image/png'); } catch (e) {}
      P.nen = 2; saveP();
    }; img.src = P.logo;
  }
  function shrink(src, cb){
    var img = new Image();
    img.onload = function(){
      var sizes = [600, 480, 360, 280, 200], out = src;
      for (var i = 0; i < sizes.length; i++) {
        var k = Math.min(1, sizes[i] / Math.max(img.width, img.height)), c = document.createElement('canvas');
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        out = c.toDataURL('image/png');
        if (out.length < 400000) break;
      }
      cb(out);
    };
    img.src = src;
  }
  function logoHtml(cls){ return coLogo() ? '<img class="' + (cls || '') + '" src="' + P.logo + '" alt="Logo trường">' : '<img class="ph-sample ' + (cls || '') + '" src="' + LOGO_MAU + '" alt="Logo mẫu Mầm Xanh Preschool">'; }

  /* ---------- Chữ ký trên mọi ấn phẩm ----------
     Góc dưới trái: tên website nhỏ (mọi file).
     Góc dưới phải: logo Mầm Xanh Preschool trên file MIỄN PHÍ; thành viên RMON Plus/Pro được bỏ logo (kiểu CapCut).
     File trả phí (trang có licenseBox) không có logo Mầm Xanh Preschool. */
  var paidPage = false;
  var LONG = 'Truy cập os.rmon.edu.vn để có thêm nhiều công cụ hữu dụng';
  /* file lớn cả trang A4: câu đầy đủ; học liệu cắt nhỏ (thẻ, nhãn): chỉ tên website */
  /* Tài liệu chuyên môn: khi trường đã có tên + logo, dòng chân trang là dòng cấp phép; tài liệu của cô có thêm logo mờ giữa trang
     (phiếu, thẻ, tô màu, tạo hình cho trẻ chỉ có dòng chữ, không logo mờ để trẻ không bị rối mắt) */
  var TRANG = (location.pathname.split('/').pop() || '').replace(/\.html$/, '');
  var NB_WM = ['ke-hoach-hoc-tap', 'ke-hoach-tuan', 'ke-hoach-nam-hoc', 'giao-an-khoa-hoc', 'kich-ban-su-kien', 'phieu-du-gio', 'tro-choi'];
  var NB_LINE = ['phieu-bai-tap', 'phieu-chu-cai', 'phieu-toan', 'phieu-su-kien', 'the-hoc', 'the-ngon-ngu', 'the-van-hoa', 'the-ba-phan', 'the-toan', 'to-mau', 'tao-hinh'];
  function noiBo(){ return (NB_WM.indexOf(TRANG) > -1 || NB_LINE.indexOf(TRANG) > -1) && P.name && coLogo(); }
  function capPhep(){ return '© Mầm Xanh Preschool · Bản cấp phép sử dụng nội bộ ' + esc(P.name); }
  function web(short){ return '<span class="os-mark os-web">' + (noiBo() ? capPhep() : short ? 'os.rmon.edu.vn' : LONG) + '</span>'; }
  function capPhepTxt(){ return P.name && coLogo() ? '© Mầm Xanh Preschool · Bản cấp phép sử dụng nội bộ ' + P.name : ''; }
  /* logo mờ nằm sau chữ cho file Word (đặt trong Header để lặp mọi trang); lỗi thì bỏ qua */
  function docxWm(D, im){
    try {
      if (!im || !P.name || !D.HorizontalPositionAlign) return null;
      var c = document.createElement('canvas'), k = 600 / Math.max(im.width, im.height); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
      var x = c.getContext('2d'); x.globalAlpha = 0.08; x.drawImage(im, 0, 0, c.width, c.height);
      var b = atob(c.toDataURL('image/png').split(',')[1]), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i);
      var h = 340, w = Math.round(c.width / c.height * h); if (w > 440) { w = 440; h = Math.round(c.height / c.width * w); }
      return new D.Paragraph({ children: [new D.ImageRun({ data: a, transformation: { width: w, height: h }, floating: { behindDocument: true,
        horizontalPosition: { relative: D.HorizontalPositionRelativeFrom.PAGE, align: D.HorizontalPositionAlign.CENTER },
        verticalPosition: { relative: D.VerticalPositionRelativeFrom.PAGE, align: D.VerticalPositionAlign.CENTER } } })] });
    } catch (e) { return null; }
  }
  function wmLogo(c){ if (NB_WM.indexOf(TRANG) < 0 || !noiBo() || c.querySelector('.wm-logo')) return; var d = document.createElement('div'); d.className = 'wm-logo'; d.innerHTML = '<img src="' + P.logo + '" alt="">'; if (getComputedStyle(c).position === 'static') c.style.position = 'relative'; c.appendChild(d); }
  function osLogo(){ return paidPage || laTV() ? '<span class="os-mark"></span>' : '<span class="os-mark os-logo"><img src="logo/logo.png" alt="RMON"><b>OS</b></span>'; }
  function brand(side){ return side === 'right' ? osLogo() : web(side === 'left-short'); }
  function signOne(po){
    if (window.MAU_NO_SIGN) return; /* trang không gắn chữ ký Mầm Xanh Preschool (vd. Lịch nghỉ lễ) */
    if (!po || po.querySelector('.os-mark')) return;
    if (getComputedStyle(po).position === 'static') po.style.position = 'relative';
    var w = po.offsetWidth || 800, d = document.createElement('div');
    d.className = 'os-sign'; d.innerHTML = web(window.MAU && MAU.shortSign) + osLogo();
    d.style.fontSize = Math.max(10, Math.round(w * 0.012)) + 'px';
    po.appendChild(d);
  }
  function sign(po){
    signOne(po);
    if (po && window.MutationObserver && !po._osSign) { po._osSign = 1; new MutationObserver(function(){ signOne(po); }).observe(po, { childList: true }); }
  }

  /* ---------- Thu nhỏ bản xem ---------- */
  function fit(poster, wrap, W, H){
    sign(poster);
    function go(){ var k = Math.min(1, wrap.clientWidth / W); poster.style.transform = 'scale(' + k + ')'; wrap.style.height = Math.ceil(H * k) + 'px'; }
    window.addEventListener('resize', go); if (window.ResizeObserver) new ResizeObserver(go).observe(wrap); go(); return go;
  }

  /* ---------- Cổng tải file (đã mở khoá chạy trực tiếp trên trình duyệt) ---------- */
  function gate(mau, cb){
    cb();
  }
  function send(){ /* local-only: không gửi dữ liệu ra ngoài */ }

  /* ---------- Xuất file ---------- */
  function clone(poster){
    var box = document.createElement('div'); box.className = 'ly-shot';
    var c = poster.cloneNode(true); c.style.transform = 'none'; c.removeAttribute('id');
    [].forEach.call(c.querySelectorAll('[contenteditable]'), function(u){ u.removeAttribute('contenteditable'); });
    [].forEach.call(c.querySelectorAll('.no-print'), function(u){ u.remove(); });
    box.appendChild(c); document.body.appendChild(box); signOne(c); wmLogo(c);
    [].forEach.call(c.querySelectorAll('img'), function(u){ if (u.getAttribute('src') === LOGO_MAU) u.setAttribute('src', LOGO_TAI); });
    return { el: c, done: function(){ box.remove(); } };
  }
  function canvas(poster){
    var cl = clone(poster);
    return load(LIB.h2c).then(function(){ return document.fonts ? document.fonts.ready : 0; })
      .then(function(){ return window.html2canvas(cl.el, { scale: 2, backgroundColor: '#ffffff', useCORS: true }); })
      .finally(cl.done);
  }
  function slug(t){ return (t || 'truong').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function savePng(poster, name){
    return canvas(poster).then(function(cv){ var a = document.createElement('a'); a.download = name + '.png'; a.href = cv.toDataURL('image/png'); document.body.appendChild(a); a.click(); a.remove(); });
  }
  /* pages: mảng hàm chuẩn bị từng trang (đổi nội dung bản xem) rồi chụp; mặc định 1 trang */
  function savePdf(poster, name, orient, pages){
    pages = pages || [function(){}];
    return load(LIB.pdf).then(function(){
      var pdf = new window.jspdf.jsPDF({ orientation: orient || 'landscape', unit: 'mm', format: 'a4' });
      var pw = orient === 'portrait' ? 210 : 297, ph = orient === 'portrait' ? 297 : 210;
      var i = 0;
      function next(){
        if (i >= pages.length) { pdf.save(name + '.pdf'); return; }
        pages[i]();
        return canvas(poster).then(function(cv){
          if (i) pdf.addPage();
          var k = Math.min(pw / cv.width, ph / cv.height), w = cv.width * k, h = cv.height * k;
          pdf.addImage(cv.toDataURL('image/jpeg', 0.93), 'JPEG', (pw - w) / 2, (ph - h) / 2, w, h);
          i++; return next();
        });
      }
      return next();
    });
  }
  function need(msg){
    if (!P.name) { msg('Anh chị điền tên trường trước nhé.'); var n = document.getElementById('mau-name'); if (n) n.focus(); return true; }
    return false;
  }

  /* contenteditable: dán chữ thường, Enter tạo đoạn mới */
  document.addEventListener('paste', function(e){
    if (!e.target.closest || !e.target.closest('[contenteditable]')) return;
    e.preventDefault(); document.execCommand('insertText', false, (e.clipboardData || window.clipboardData).getData('text'));
  });

  /* ---------- Gói trả phí: mã kích hoạt, khóa logo ---------- */
  var KL = 'rmonos-ban-quyen', M_CHON = 0;
  var SP = { 'phieu-su-kien': ['Phiếu học tập theo chủ đề, mùa và sự kiện', '99.000đ'], 'tao-hinh-nang-cao': ['Tạo hình nâng cao', '99.000đ'], 'ke-hoach-thang': ['Kế hoạch tháng và tuần', '99.000đ/tháng'], 'chung-nhan': ['Chứng nhận cho bé có ảnh', '99.000đ'], 'ke-hoach-tuan': ['Kế hoạch tuần', '99.000đ'], 'giao-an-thang': ['Giáo án chi tiết 1 tháng', '199.000đ/tháng'], 'giao-an-ngay': ['Combo giáo án năm trọn gói', '1.990.000đ'], 'theo-doi-hoc-phi': ['Bảng tính học phí tự động', '999.000đ'], 'khung-luong': ['Bảng tính lương tự động', '680.000đ'], 'nhan-xet-be': ['Phiếu nhận xét bé', '99.000đ'], 'the-hoc': ['Bộ thẻ học theo chủ đề', '99.000đ'], 'kich-ban-mc': ['Kịch bản MC sự kiện', '99.000đ'], 'phieu-bai-tap': ['Phiếu bé làm quen chữ cái và toán', '99.000đ'], 'phieu-chu-cai': ['Phiếu bé làm quen chữ cái', '99.000đ'], 'phieu-toan': ['Phiếu bé làm quen với toán', '99.000đ'], 'the-ba-phan': ['Bộ thẻ Montessori', '199.000đ'], 'the-ngon-ngu': ['Bộ Thẻ Ngôn Ngữ', '199.000đ'], 'the-toan': ['Bộ Thẻ Toán', '99.000đ'], 'the-van-hoa': ['Sinh nhật Montessori', '99.000đ'], 'thanh-vien-gv': ['RMON Plus 1 năm', '299.000đ'], 'thanh-vien-vang': ['RMON Pro 1 năm', '599.000đ'] };
  /* Thẻ thành viên 1 năm (sửa danh sách tại đây):
     RMON Plus 299K mở mọi công cụ giá dưới 100K; RMON Pro 599K mở mọi công cụ của giáo viên (và cả công cụ dưới 100K) */
  /* Bộ chuyên môn (KH_SP: kế hoạch tháng, tuần, giáo án) bán riêng, KHÔNG nằm trong RMON Plus/Pro (chốt 09/11/2026) */
  var KH_SP = ['ke-hoach-thang', 'ke-hoach-tuan', 'giao-an-thang', 'giao-an-ngay'];
  var GV_SP = ['phieu-su-kien', 'tao-hinh-nang-cao', 'chung-nhan', 'nhan-xet-be', 'the-hoc', 'kich-ban-mc', 'phieu-bai-tap', 'phieu-chu-cai', 'phieu-toan', 'the-ba-phan', 'the-ngon-ngu', 'the-toan', 'the-van-hoa'];
  function gia(sp){ return +(((SP[sp] || [])[1] || '').replace(/\D/g, '')) || 0; }
  function duoi100(sp){ var g = gia(sp); return g > 0 && g < 100000 && !/^thanh-vien/.test(sp) && KH_SP.indexOf(sp) < 0; }
  var GOI = { 'thanh-vien-vang': { ten: 'RMON Pro', mo: function(sp){ return GV_SP.indexOf(sp) > -1 || duoi100(sp); } },
              'thanh-vien-gv':   { ten: 'RMON Plus', mo: duoi100 } };
  var TV = 'thanh-vien-gv';
  /* Hạn dùng (chốt 02/11/2026): công cụ mở bằng mã và thẻ thành viên dùng 1 năm kể từ ngày kích hoạt;
     file Excel khách tự dùng (FILE_SP) mua đứt, tính theo lượt tải. File đã tải về luôn dùng được. */
  var FILE_SP = ['theo-doi-hoc-phi', 'khung-luong'];
  function lic(){ return get(KL); }
  function hetHan(l){ l = l || lic(); var h = l && (l.het || l.tv_het); return h ? new Date(h) : null; }
  function conHan(l){ var h = hetHan(l); return !h || h > new Date(); }
  function ngay(d){ return d.toLocaleDateString('vi-VN'); }
  function goiCua(l){ l = l || lic(); if (!(l && l.san_pham)) return ''; return ['thanh-vien-vang', 'thanh-vien-gv'].filter(function(k){ return l.san_pham.indexOf(k) > -1; })[0] || ''; }
  function laTV(l){ l = l || lic(); var g = goiCua(l); return g && conHan(l) ? g : ''; }
  /* Gói gồm gói (chốt 08/11/2026): mã Kế hoạch tháng mở cả Kế hoạch tuần; combo giáo án năm mở KH tháng, tuần, giáo án tháng */
  var KEM = { 'ke-hoach-thang': ['ke-hoach-tuan'], 'giao-an-ngay': ['ke-hoach-thang', 'ke-hoach-tuan', 'giao-an-thang'] };
  function coSp(l, sp){ return l.san_pham.indexOf(sp) > -1 || Object.keys(KEM).some(function(k){ return l.san_pham.indexOf(k) > -1 && KEM[k].indexOf(sp) > -1; }); }
  function owns(sp){ var l = lic(); if (!(l && l.san_pham)) return false; if (coSp(l, sp)) return FILE_SP.indexOf(sp) > -1 || conHan(l); var g = laTV(l); return !!(g && GOI[g].mo(sp)); }
  /* mã có gói này (hoặc thẻ thành viên mở gói này) nhưng đã hết hạn */
  function quaHan(sp){ var l = lic(); if (!(l && l.san_pham) || conHan(l)) return false; var g = goiCua(l); return coSp(l, sp) || !!(g && GOI[g].mo(sp)); }
  /* ---------- Bộ chuyên môn mở theo tháng (chốt 09/11/2026) ----------
     - Kế hoạch tháng mới phát hành ngày 25 của tháng trước (tháng 9 mở 25/8).
     - Mã Kế hoạch tháng và tuần (99K) và Giáo án tháng (199K): mỗi lần mua mở 1 tháng, vẫn dùng 1 mã chính;
       mua tháng sau thì nhập mã mới vào ô "Thêm tháng", tháng đó được cộng vào mã chính (bảng os_ma_thang).
     - Combo giáo án năm (giao-an-ngay): 1 mã mở mọi tháng của năm học, tháng nào phát hành thì tải được tháng đó.
     - Kế hoạch tuần đi cùng Kế hoạch tháng. Mã cũ bán trước 09/11/2026 được giữ quyền cả năm (đánh dấu ca-nam). */
  var NAM_HOC = 2026, THANG_NH = [9, 10, 11, 12, 1, 2, 3, 4, 5];
  function phatHanh(m){ return new Date(m >= 8 ? NAM_HOC : NAM_HOC + 1, m - 2, 25); }
  function thangMoi(){ var now = new Date(), r = THANG_NH[0]; THANG_NH.forEach(function(m){ if (phatHanh(m) <= now) r = m; }); return r; }
  /* Tháng đã có bản mới (soạn theo chương trình mới, chị Hằng đã duyệt). Soạn xong tháng nào thì thêm số tháng vào đây:
     tháng đó tự hiện ra và tự mở tải từ ngày 25 tháng trước. Tháng 11, 12 mở sẵn (chốt 11/11/2026). */
  var THANG_MOI = { kh: [9, 10, 11, 12, 1, 2, 3, 4, 5], ga: [9, 10, 11, 12, 1, 2, 3, 4, 5] };
  function thangHien(loai){ var now = new Date(); return THANG_NH.filter(function(m){ return THANG_MOI[loai].indexOf(m) > -1; }); }
  function gocKH(sp){ return sp === 'ke-hoach-tuan' ? 'ke-hoach-thang' : sp; }
  function laTheoThang(sp){ return gocKH(sp) === 'ke-hoach-thang' || sp === 'giao-an-thang'; }
  function coCombo(l){ return l && l.san_pham && l.san_pham.indexOf('giao-an-ngay') > -1; }
  function dsThang(sp){ var l = lic(); return l && l.thang ? l.thang[gocKH(sp)] : null; }
  /* '' = được tải; 'chua-mua'; 'chua-ph' = tháng chưa phát hành; 'cho' = đang hỏi máy chủ; 'ngoai' = mã chưa mở tháng này */
  function moThang(sp, m){
    var l = lic();
    if (!owns(sp)) return 'chua-mua';
    if (KH_SP.indexOf(sp) < 0 || coCombo(l) || !laTheoThang(sp)) return '';
    if (sp === 'ke-hoach-tuan' && l.san_pham.indexOf('ke-hoach-tuan') > -1) return '';
    var t = dsThang(sp);
    if (t === 'ca-nam') return '';
    if (!t) { layThang(sp); return 'cho'; }
    return t.indexOf(m) > -1 ? '' : 'ngoai';
  }
  function ngayPH(m){ var d = phatHanh(m); return d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear(); }
  function loiThang(sp, m){
    var r = moThang(sp, m), t = dsThang(sp);
    if (r === 'chua-ph') return (sp === 'giao-an-thang' ? 'Giáo án' : 'Kế hoạch') + ' tháng ' + m + ' sẽ mở ngày ' + ngayPH(m) + '. Bây giờ anh chị xem thử được, đến ngày đó tải file mang logo trường.';
    if (r === 'cho') return 'Đang kiểm tra các tháng của mã, anh chị bấm lại sau vài giây nhé.';
    if (r === 'ngoai') return 'Mã của anh chị đang mở ' + (t && t.length ? 'tháng ' + t.join(', ') : 'tháng khác') + '. Mua thêm tháng ' + m + ' (' + ((SP[gocKH(sp)] || [])[1] || '') + ') rồi nhập mã mới vào ô "Thêm tháng" ngay dưới mã của anh chị.';
    return '';
  }
  var dangLay = {};
  function layThang(sp, them){
    var l = lic(), g = gocKH(sp); if (!(l && l.ma) || (dangLay[g] && !them)) return Promise.resolve();
    dangLay[g] = 1;
    var body = { p_ma: l.ma, p_sdt: l.sdt, p_sp: g, p_thang: thangMoi() };
    var call = them ? rpc('os_thang_them', Object.assign(body, { p_ma_moi: them.ma, p_thang: them.m })) : rpc('os_thang', body);
    return call.then(function(r){
      dangLay[g] = 0; var x = lic(); if (!x) return r;
      if (r && r.ok) { x.thang = x.thang || {}; x.thang[g] = r.thang; put(KL, x); subs.forEach(function(f){ f(P); }); }
      return r;
    }, function(){ dangLay[g] = 0; return { ok: false, loi: 'Mất mạng, anh chị thử lại nhé.' }; });
  }
  function goiMo(sp){ return duoi100(sp) ? 'thanh-vien-gv' : GV_SP.indexOf(sp) > -1 ? 'thanh-vien-vang' : ''; }
  /* Hạn dùng của mã: hỏi máy chủ khi kích hoạt và mỗi ngày một lần */
  function tvHan(force){
    var l = lic(); if (!(l && l.ma)) return Promise.resolve();
    /* mã đã hết hạn thì hỏi lại mỗi lần mở trang, để chị gia hạn xong là khách dùng được ngay */
    if (!force && l.tv_xem && Date.now() - l.tv_xem < 864e5 && conHan(l)) return Promise.resolve();
    var a = rpc('os_han', { p_ma: l.ma, p_sdt: l.sdt }).then(function(r){ var x = lic(); if (!x || !r || !r.ok) return; x.het = r.het_han; x.luot = { toi_da: r.luot_toi_da, da_tai: r.da_tai || {} }; put(KL, x); }, function(){});
    var b = goiCua(l) ? rpc('os_tv_han', { p_ma: l.ma, p_sdt: l.sdt }).then(function(r){ var x = lic(); if (!x || !r || !r.ok) return; x.tv_het = r.het_han; put(KL, x); }, function(){}) : Promise.resolve();
    return Promise.all([a, b]).then(function(){ var x = lic(); if (x) { x.tv_xem = Date.now(); put(KL, x); } subs.forEach(function(f){ f(P); }); });
  }
  /* Số điện thoại: khách hay gõ thừa số 0 (00971…), đầu +84 hoặc thiếu số 0 đầu */
  function chuanSdt(v){ var s = String(v || '').replace(/\D/g, ''); if (/^84\d{9}$/.test(s)) s = '0' + s.slice(2); else if (/^00+\d{9}$/.test(s)) s = '0' + s.replace(/^0+/, ''); else if (/^[1-9]\d{8}$/.test(s)) s = '0' + s; return s; }
  function rpc(fn, body){
    return fetch(LEAD.url.replace('/os_khach', '/rpc/' + fn), { method: 'POST', headers: { apikey: LEAD.key, 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function(r){ return r.json(); });
  }
  /* Thiết bị: mỗi trình duyệt một mã nhận diện; mỗi mã kích hoạt dùng tối đa 3 thiết bị (máy chủ đếm) */
  function tbId(){ var t = get('rmonos-tb'); if (t && t.id) return t.id; var id = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : 'tb-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12); put('rmonos-tb', { id: id }); return id; }
  function tbTen(){ var u = navigator.userAgent, h = /iPhone|iPad/.test(u) ? 'iPhone/iPad' : /Android/.test(u) ? 'Android' : /Mac/.test(u) ? 'Mac' : /Windows/.test(u) ? 'Windows' : 'Máy khác', b = /Zalo/i.test(u) ? 'Zalo' : /FBAN|FBAV/.test(u) ? 'Facebook' : /Edg\//.test(u) ? 'Edge' : /CriOS|Chrome/.test(u) ? 'Chrome' : /Safari/.test(u) ? 'Safari' : /Firefox/.test(u) ? 'Firefox' : 'Trình duyệt'; return h + ' · ' + b; }
  /* ok(true) khi thiết bị hợp lệ; máy chủ chưa có hàm (chưa chạy SQL) hay mất mạng thì cho qua */
  function tbDangKy(ma, sdt){
    return rpc('os_thiet_bi', { p_ma: ma, p_sdt: sdt, p_tb: tbId(), p_ten: tbTen() }).then(function(r){
      if (r && r.ok === false && r.loi) return r.loi;
      return null;
    }, function(){ return null; });
  }
  /* Khi đã có bản quyền: dùng đúng tên trường, logo đã gắn với mã, không cho đổi */
  function applyLic(){ var l = lic(); if (!l) return; P.name = l.truong; P.logo = l.logo; P.locked = l.ma; macDinh(); subs.forEach(function(f){ f(P); }); }
  function licenseBox(el, sp, onOk){
    paidPage = true;
    var info = SP[sp] || [sp, ''];
    function render(){
      var l = lic();
      if (owns(sp)) {
        var laFile = FILE_SP.indexOf(sp) > -1 && l.san_pham.indexOf(sp) > -1, h = hetHan(l), han = '';
        if (laFile) { var lt = l.luot || {}, toi = lt.toi_da || 3, da = (lt.da_tai || {})[sp] || 0; han = 'Đã tải ' + da + '/' + toi + ' lượt · '; }
        else if (h) han = 'Dùng đến ' + ngay(h) + ' · ';
        el.className = 'lic-box ok';
        var thang = '';
        if (KH_SP.indexOf(sp) > -1 && coCombo(l)) thang = 'Combo năm trọn gói: mở cả năm học · ';
        else if (laTheoThang(sp) && !(sp === 'ke-hoach-tuan' && l.san_pham.indexOf('ke-hoach-tuan') > -1)) {
          var ds = dsThang(sp); if (!ds) layThang(sp);
          thang = ds === 'ca-nam' ? 'Mở cả năm học · ' : ds ? 'Đang mở tháng ' + ds.join(', ') + ' · ' : '';
        }
        el.innerHTML = '<b>' + (l.san_pham.indexOf(sp) < 0 && laTV(l) ? GOI[laTV(l)].ten + ' · ' : 'Cấp phép cho ') + esc(l.truong) + '</b><span>' + thang + han + 'Mã ' + esc(l.ma) + ' · mọi file tải về mang tên và logo của trường.</span>' + (window.RMON_NHOM ? window.RMON_NHOM.nho() : '');
        if (laTheoThang(sp) && !coCombo(l) && dsThang(sp) !== 'ca-nam') {
          var fm = document.createElement('form'); fm.className = 'lic-form'; fm.noValidate = true;
          fm.innerHTML = '<input placeholder="Thêm tháng: nhập mã mới RM-…" autocomplete="off"><button class="btn small" type="submit">Thêm tháng</button><p class="lic-msg" aria-live="polite"></p>';
          fm.addEventListener('submit', function(e){
            e.preventDefault(); var mm = fm.querySelector('.lic-msg'), mo = fm.querySelector('input').value.trim();
            if (!mo) { mm.textContent = 'Anh chị nhập mã mới vừa nhận nhé.'; return; }
            var m = M_CHON || thangMoi();
            mm.textContent = 'Đang thêm tháng ' + m + '…';
            layThang(sp, { ma: mo, m: m }).then(function(r){ mm.textContent = r && r.ok ? 'Đã thêm tháng ' + m + ' vào mã ' + l.ma + '.' : (r && r.loi) || 'Chưa thêm được, anh chị thử lại nhé.'; if (r && r.ok) render(); });
          });
          el.appendChild(fm);
        }
        var pf = document.getElementById('mau-profile'); if (pf) pf.hidden = true;
        return;
      }
      if (quaHan(sp)) {
        var g0 = l.san_pham.indexOf(sp) > -1 ? sp : goiCua(l);
        el.className = 'lic-box';
        el.innerHTML = '<div><b>Mã ' + esc(l.ma) + ' đã hết hạn ngày ' + ngay(hetHan(l)) + '</b><span>Các file anh chị đã tải về vẫn dùng bình thường. Gia hạn thêm 1 năm để tạo file mới mang logo ' + esc(l.truong) + '.</span></div>' +
          '<a class="btn cta small" href="thanh-toan.html#' + g0 + '">Gia hạn ' + ((SP[g0] || [])[1] || '') + '/năm</a>' +
          '<a class="btn ghost small" href="https://zalo.me/0981810826" target="_blank" rel="noopener">Nhắn Zalo Mầm Xanh Preschool</a>';
        if (window.RMTD) window.RMTD.ghi('het_han', sp);
        var pf2 = document.getElementById('mau-profile'); if (pf2) pf2.hidden = true;
        return;
      }
      el.className = 'lic-box';
      el.innerHTML = '<div><b>Bản xem thử</b><span>Gói <b>' + info[0] + ' ' + info[1] + '</b>: chuyển khoản, Mầm Xanh Preschool gửi mã về số điện thoại của anh chị. Nhập mã để tải file đầy đủ mang logo trường.</span></div>' +
        '<a class="btn cta small" href="thanh-toan.html#' + sp + '">Mua gói ' + info[1] + '</a>' +
        (goiMo(sp) === 'thanh-vien-gv' ? '<a class="btn ghost small" href="thanh-toan.html#thanh-vien-gv">RMON Plus 299K/năm: mở mọi công cụ dưới 100K</a>' : goiMo(sp) ? '<a class="btn ghost small" href="thanh-toan.html#thanh-vien-vang">RMON Pro 599K/năm: mở mọi công cụ giáo viên</a>' : '') +
        '<form class="lic-form" novalidate><input id="lic-ma" placeholder="Mã kích hoạt RM-…" autocomplete="off"><input id="lic-sdt" type="tel" inputmode="numeric" placeholder="Số điện thoại đã đăng ký"><button class="btn small" type="submit">Kích hoạt</button><p class="lic-msg" aria-live="polite"></p></form>';
      var pre = get('rmonos-ma-cho'); if (pre) { el.querySelector('#lic-ma').value = pre.ma || ''; el.querySelector('#lic-sdt').value = pre.sdt || ''; }
      var tl = get('rmonos-tb-loi'); if (tl && tl.loi) { el.querySelector('.lic-msg').textContent = tl.loi; try { localStorage.removeItem('rmonos-tb-loi'); } catch (e) {} }
      el.querySelector('form').addEventListener('submit', function(e){
        e.preventDefault();
        var m = el.querySelector('.lic-msg'), ma = el.querySelector('#lic-ma').value.replace(/\s/g, '').toUpperCase(), sdt = chuanSdt(el.querySelector('#lic-sdt').value);
        if (!ma || !/^0\d{9}$/.test(sdt)) { m.textContent = 'Anh chị nhập mã và số điện thoại 10 số nhé.'; return; }
        function done(r){
          m.textContent = 'Đang kiểm tra thiết bị…';
          tbDangKy(r.ma, sdt).then(function(loi){ if (loi) { m.textContent = loi; return; } luu(r); });
        }
        function luu(r){
          var old = lic(), sps = [];
          if (old && old.ma === r.ma) sps = old.san_pham || [];
          r.san_pham.forEach(function(x){ if (sps.indexOf(x) < 0) sps.push(x); });
          put(KL, { ma: r.ma, sdt: sdt, san_pham: sps, truong: r.truong, logo: r.logo });
          applyLic(); render(); if (window.RMTD) window.RMTD.ghi('kich_hoat', sp); if (onOk) onOk();
          tvHan(true).then(render);
        }
        function fail(){ m.textContent = 'Mất mạng, anh chị thử lại nhé.'; }
        function ask(ok){
          var box = document.createElement('div'); box.className = 'gate';
          box.innerHTML = '<div class="gate-card lic-ask"><p class="eyebrow">Xác nhận bản quyền</p><h3>Tài liệu này sẽ mang tên trường anh chị</h3>' +
            '<div class="lic-prev"><span class="lp-logo"><img src="' + P.logo + '" alt=""></span><b>' + esc(P.name) + '</b></div>' +
            '<p class="gate-sub">Logo và tên trường sẽ được gắn cùng mã này, để mọi tài liệu tải về luôn là của riêng trường mình. Sau khi kích hoạt sẽ không đổi được nữa, anh chị kiểm tra lại giúp Mầm Xanh Preschool một chút nhé.</p>' +
            '<div class="toolbar"><button class="btn cta" type="button" data-ok>Đúng rồi, kích hoạt</button><button class="btn ghost" type="button" data-no>Để tôi sửa lại</button></div></div>';
          document.body.appendChild(box);
          box.addEventListener('click', function(e){
            if (e.target.closest('[data-ok]')) { box.remove(); ok(); }
            else if (e.target.closest('[data-no]') || e.target === box) box.remove();
          });
        }

        m.textContent = 'Đang kiểm tra…';
        /* Mã đã kích hoạt trước đó (máy khác, trình duyệt khác): mở lại ngay với logo, tên trường đã khóa */
        rpc('os_kich_hoat', { p_ma: ma, p_sdt: sdt, p_truong: '', p_logo: '' }).then(function(r){
          if (r && r.ok) { done(r); return; }
          if (!r || !/tên trường và logo/.test(r.loi || '')) { m.textContent = (r && r.loi) || 'Chưa kích hoạt được, anh chị thử lại nhé.'; return; }
          /* Mã mới: cần tên trường và logo để khóa vào mã */
          if (!P.name || !coLogo()) { m.textContent = 'Anh chị điền tên trường và tải logo của trường ở bên dưới giúp Mầm Xanh Preschool nhé, để tài liệu mang đúng dấu ấn của trường mình.'; return; }
          m.textContent = '';
          ask(function(){ m.textContent = 'Đang kích hoạt…'; shrink(P.logo, function(lg){ P.logo = lg; rpc('os_kich_hoat', { p_ma: ma, p_sdt: sdt, p_truong: P.name, p_logo: lg }).then(function(x){
            if (!x || !x.ok) { m.textContent = (x && x.loi) || 'Chưa kích hoạt được, anh chị thử lại nhé.'; return; }
            done(x);
          }, fail); }); });
        }, fail);
      });
    }
    render(); subs.push(render); return { refresh: render };
  }
  if (lic()) { applyLic(); setTimeout(function(){ tvHan(false); }, 1500);
    /* kiểm tra thiết bị mỗi lần mở trang: thiết bị bị gỡ thì phải kích hoạt lại */
    setTimeout(function(){ var l = lic(); if (!l) return; tbDangKy(l.ma, l.sdt).then(function(loi){ if (!loi) return; try { localStorage.removeItem(KL); } catch (e) {} put('rmonos-tb-loi', { loi: loi }); location.reload(); }); }, 2500); }

  window.MAU = { P: P, esc: esc, capPhep: capPhepTxt, docxWm: docxWm, on: function(f){ subs.push(f); }, save: saveP, profileForm: profileForm, logo: logoHtml, logoMau: LOGO_MAU, logoTai: logoTai, coLogo: coLogo, fit: fit,
    gate: gate, need: need, owns: owns, moThang: moThang, loiThang: loiThang, phatHanh: phatHanh, thangHien: thangHien, ngayPH: ngayPH, chonThang: function(m){ M_CHON = m; }, KH_SP: KH_SP, quaHan: quaHan, han: tvHan, paid: function(){ return paidPage; }, laTV: laTV, GOI: GOI, GV_SP: GV_SP, licenseBox: licenseBox, tb: tbId, SP: SP, png: savePng, pdf: savePdf, canvas: canvas, sign: sign, brand: brand, slug: slug, load: load, get: get, put: put };
})();
