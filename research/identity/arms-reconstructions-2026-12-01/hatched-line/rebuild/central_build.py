#!/usr/bin/env python3
"""Manually constructed coat-of-arms geometry. No bitmap tracing is used.

The source image is used by the separate review script, never by this builder.
All dimensions below are authored in the reference's 2048 x 1835 coordinates.
"""
from pathlib import Path
import math
from xml.sax.saxutils import escape
from flag_build import flag_elements

ROOT = Path(__file__).resolve().parent

def path(d, fill='white', stroke='black', sw=7, **attrs):
    a = ' '.join(f'{k.replace("_", "-")}="{escape(str(v))}"' for k,v in attrs.items())
    return f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round" {a}/>'

def circ(x,y,r,fill='white',stroke='black',sw=5):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'

def ellipse(x,y,rx,ry,fill='white',stroke='black',sw=5):
    return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'

def group(name, items):
    return f'<g id="{name}" inkscape:groupmode="layer" inkscape:label="{name.replace("-", " ").title()}">\n'+'\n'.join(items)+'\n</g>'

def crown():
    p=[]
    # Cross at the top of the principal crown: a separate geometric charge.
    p.append(group('crown-cross',[
      path('M949 491 Q984 485 1021 491 L1009 508 L1020 501 L1020 563 L997 544 L976 544 L949 563 L948 505 L944 499 Z',fill='black',sw=5),
      path('M960 495 L1013 495 L997 512 L974 512 Z',stroke='none',sw=0),
      path('M956 508 L971 519 L971 534 L956 546 Z M1012 509 L1002 519 L1002 534 L1013 546 Z M978 520 L993 520 L993 533 L978 533 Z',stroke='none',sw=0),
      path('M978 541 L993 541 L996 561 L1015 567 L1013 578 Q987 570 959 578 L958 567 L972 563 Z',sw=6),
      path('M952 575 Q987 564 1020 576 Q1011 597 987 597 Q962 597 952 575 Z',sw=6),
    ]))
    # The arches are constructed as two nested curves; pearls remain individual.
    p.append(group('crown-arches',[
      path('M785 661 C795 609 846 569 924 570 C946 578 954 611 964 651 L938 655 C923 620 913 609 907 606 C863 603 830 622 819 659 Z',fill='black',sw=10),
      path('M1012 650 C1021 608 1030 581 1045 571 C1113 574 1175 608 1185 657 L1156 659 C1143 623 1104 607 1067 607 C1054 614 1045 633 1039 655 Z',fill='black',sw=10),
      path('M806 652 C823 616 868 592 932 594 L937 606 C882 602 843 618 822 653 Z',stroke='none',sw=0),
      path('M826 650 C846 623 886 608 928 608 L936 632 C912 621 896 629 875 637 C855 630 840 636 826 650 Z',stroke='none',sw=0),
      path('M1041 595 C1100 594 1155 615 1167 653 L1150 650 C1129 618 1092 606 1037 606 Z',stroke='none',sw=0),
      path('M1041 608 C1083 609 1128 625 1152 650 C1123 632 1098 631 1076 638 C1062 630 1052 628 1033 634 Z',stroke='none',sw=0),
      path('M824 647 C845 619 884 605 928 605 M1041 605 C1090 606 1134 624 1153 647',fill='none',sw=5.5),
    ]))
    beads=[]
    for x,y,r in [(797,644,11),(807,620,11),(826,602,11),(848,589,11),(870,582,11),(893,577,11),(916,577,11),(1054,577,11),(1076,580,11),(1099,585,11),(1121,593,11),(1143,604,11),(1161,618,11),(1171,641,11)]:
        beads.append(circ(x,y,r,sw=7))
    p.append(group('crown-pearls',beads))
    p.append(group('crown-arch-ribs',[
      path('M933 569 Q944 563 951 583 Q965 614 972 651 L955 652 Q947 613 931 586 Q925 575 933 569 Z',sw=7),
      path('M1027 572 Q1034 566 1043 574 Q1030 601 1015 650 L1000 651 Q1007 609 1027 572 Z',sw=7),
      path('M969 596 Q985 606 1006 596 L1001 651 L973 651 Z',sw=6),
      circ(986,613,10,sw=5),circ(987,635,10,sw=5),
    ]))
    # White crown body carries the black cap and four contrasting charges.
    p.append(group('crown-cap',[
      path('M782 662 Q796 654 821 650 C839 632 858 628 875 639 C898 626 920 625 941 638 Q983 649 1027 638 C1045 624 1062 631 1076 639 Q1108 623 1137 640 Q1157 650 1184 657 Q1189 667 1175 690 L1175 707 Q1174 717 1164 722 L1147 753 Q1147 766 1155 779 L1145 799 L825 798 Q815 785 819 775 Q829 766 822 751 L802 720 Q790 718 794 700 Q795 687 782 662 Z',sw=11),
      path('M822 651 C836 636 855 628 874 639 C900 625 921 627 942 641 C956 648 1013 650 1028 641 C1046 627 1062 630 1077 638 C1100 629 1124 626 1143 645 L1153 685 Q1147 681 1139 666 L1128 716 L1149 708 Q1143 735 1114 742 Q1088 745 1076 722 Q1061 745 1040 744 Q1002 749 994 709 L979 709 Q971 748 941 744 Q911 748 898 723 Q884 749 858 742 Q832 738 821 717 Q826 717 839 724 L831 674 L817 694 Z',fill='black',stroke='none',sw=0),
    ]))
    # Fleur-de-lis is a designed motif, repeated with a controlled reflection.
    fleur='M894 653 C885 660 884 679 887 696 C881 694 878 686 869 685 C858 685 859 698 866 706 C872 713 875 715 878 721 C879 708 886 704 890 712 C896 734 876 746 861 747 C877 755 892 744 899 735 C910 750 929 754 940 747 C921 744 905 734 907 715 C908 703 918 703 920 714 C922 705 931 690 925 682 C919 673 908 684 904 696 C899 699 907 672 894 653 Z'
    p.append(group('crown-fleurs',[
      path(fleur,fill='white',stroke='none',sw=0),
      f'<g transform="translate(1972 0) scale(-1 1)">{path(fleur,fill="white",stroke="none",sw=0)}</g>'
    ]))
    p.append(group('crown-central-cross',[
      path('M956 650 Q986 645 1017 650 L993 678 Q987 675 977 679 Z',stroke='none',sw=0),
      path('M944 664 C951 678 961 686 975 692 L975 698 C963 711 953 720 945 725 Z',stroke='none',sw=0),
      path('M1026 660 C1019 674 1009 684 998 691 L998 698 C1009 710 1017 718 1026 724 Z',stroke='none',sw=0),
      circ(986.5,695.2,12.8,sw=4.8),
      path('M802 721 Q818 750 845 756 Q876 763 898 737 Q915 765 943 758 Q970 757 986 729 Q1001 758 1032 759 Q1057 761 1075 737 Q1096 760 1124 753 Q1145 746 1161 725',fill='none',sw=5),
      path('M827 756 L1145 756 L1145 769 L827 769 Z',sw=5),
    ]))
    p.append(group('crown-jewelled-band',[
      path('M830 770 L1143 770 Q1155 773 1154 784 Q1154 797 1143 799 L829 799 Q816 797 815 786 Q817 774 830 770 Z',sw=7),
      path('M828 773 L852 784 L827 796 M1143 773 L1119 784 L1142 796',fill='none',sw=5),
      path('M958 784 L985 773 L1012 784 L986 796 Z',sw=5),
      '<rect x="885" y="777" width="40" height="15" rx="7.5" fill="white" stroke="black" stroke-width="4"/>',
      '<rect x="891" y="782" width="28" height="5" rx="2.5" fill="black"/>',
      '<rect x="1048" y="777" width="40" height="15" rx="7.5" fill="white" stroke="black" stroke-width="4"/>',
      '<rect x="1054" y="782" width="28" height="5" rx="2.5" fill="black"/>',
    ]+[circ(x,y,3.1,fill='black',stroke='none',sw=0) for x in [863,874,937,948,1023,1034,1097,1108] for y in [779,790]]))
    p.append(group('crown-lower-band',[
      path('M834 800 L1137 800 Q1151 801 1151 813 Q1151 826 1137 827 L835 828 Q820 827 821 814 Q821 802 834 800 Z',sw=8),
    ]+[path(f'M{x+1} 808 C{x+7} 807 {x+19} 811 {x+28} 814 C{x+20} 817 {x+10} 819 {x+2} 819 C{x-1} 818 {x+6} 816 {x+14} 814 C{x+7} 812 {x-2} 810 {x+1} 808 Z',fill='black',stroke='none',sw=0) for x in [869,946,1017,1092]]))
    return group('principal-crown',p)

SHIELD='M789 823 L1182 823 L1184 1231 Q1185 1267 1157 1278 Q1138 1285 1107 1286 Q1019 1288 989 1327 Q958 1288 872 1287 Q793 1289 788 1244 Z'

def waves(y):
    return f'M780 {y} C808 {y+15} 827 {y+12} 850 {y+4} S883 {y-6} 905 {y+1} S932 {y+15} 955 {y+7} S982 {y-6} 1007 {y+1} S1033 {y+14} 1059 {y+4} S1090 {y-7} 1118 {y+1} S1156 {y+15} 1193 {y}'

def periodic_wave(params,offset=0):
    """Cubic approximation of a designed periodic wave, not a traced contour."""
    base,a,b,c,d,slope,period,*_=params
    def value(x):
        t=2*math.pi*(x-790)/period
        y=base+offset+a*math.sin(t)+b*math.cos(t)+c*math.sin(2*t)+d*math.cos(2*t)+slope*(x-986)/200
        dy=(a*math.cos(t)-b*math.sin(t)+2*c*math.cos(2*t)-2*d*math.sin(2*t))*2*math.pi/period+slope/200
        return y,dy
    xs=list(range(776,1207,18))
    y,_=value(xs[0]);parts=[f'M{xs[0]} {y:.4f}']
    for x0,x1 in zip(xs,xs[1:]):
        y0,m0=value(x0);y1,m1=value(x1);delta=(x1-x0)/3
        parts.append(f'C{x0+delta:.4f} {y0+delta*m0:.4f} {x1-delta:.4f} {y1-delta*m1:.4f} {x1} {y1:.4f}')
    return ' '.join(parts)

def shield():
    p=[f'<defs><clipPath id="shield-clip"><path d="{SHIELD}"/></clipPath></defs>',path(SHIELD,sw=9)]
    flag=flag_elements()
    sea=[]
    bundles=[
      ('upper-wave-bundle',[1025.870055,4.456617,-3.283741,.237059,.211317,-.683873,106.374989,14.76266,14.367611,13.791302,7.631389],4),
      ('middle-wave-bundle',[1105.007892,3.985608,-3.194883,-.065786,-.770491,-1.602057,108.464392,13.513261,13.498345,14.08628,7.630785],4),
    ]
    for name,params,count in bundles:
        offsets=[0,params[7],params[7]+params[8],sum(params[7:10])]
        sea.append(group(name,[path(periodic_wave(params,offset),fill='none',sw=params[10]) for offset in offsets]))
    sea.append('<g id="lower-wave-bundle" transform="translate(4 -4)">'+''.join(path(waves(y),fill='none',sw=7.2) for y in [1194,1207,1220,1233,1246,1259])+'</g>')
    p.append(f'<g clip-path="url(#shield-clip)">{group("union-flag",flag)}{group("sea-waves",sea)}</g>')
    # Alternating straight and flame-shaped rays, authored as bounded shapes.
    rays=[
      'M974 1196 L987 1010 L1003 1196 Z',
      'M951 1201 C950 1184 946 1171 943 1157 C936 1137 932 1120 933 1100 C935 1067 932 1050 922 1034 C947 1054 951 1076 950 1100 C949 1126 954 1144 966 1164 Q973 1181 974 1194 Z',
      'M928 1212 L882 1057 L950 1203 Z',
      'M907 1227 C879 1201 874 1180 871 1156 C867 1126 856 1105 839 1088 C864 1106 877 1127 886 1155 Q891 1182 923 1216 Z',
      'M888 1245 L797 1132 L908 1227 Z',
      'M877 1267 C848 1261 840 1232 824 1213 Q811 1203 798 1191 C823 1198 838 1210 848 1225 Q860 1245 888 1246 Z',
      'M870 1283 L799 1243 L879 1266 Z',
      'M1004 1196 C1004 1172 1010 1157 1019 1139 C1030 1119 1030 1098 1027 1080 C1026 1061 1036 1045 1054 1035 C1043 1054 1036 1074 1042 1100 C1047 1118 1044 1138 1037 1155 Q1028 1178 1028 1203 Z',
      'M1028 1206 L1094 1059 L1052 1217 Z',
      'M1052 1219 C1081 1190 1087 1175 1092 1149 Q1102 1104 1145 1083 C1121 1107 1110 1131 1106 1156 Q1101 1201 1070 1232 Z',
      'M1071 1232 L1181 1127 L1089 1249 Z',
      'M1087 1247 C1117 1239 1125 1224 1140 1209 Q1160 1191 1181 1189 C1158 1204 1152 1225 1138 1243 Q1123 1259 1098 1270 Z',
      'M1098 1267 L1180 1240 L1105 1285 Z',
    ]
    p.append(group('sun-rays',[path(d,sw=6.5) for d in rays]))
    p.append(group('setting-sun',[
      path('M869 1286 C882 1230 931 1193 985 1193 C1045 1191 1091 1232 1107 1285 Q1015 1287 989 1327 Q960 1288 869 1286 Z',sw=7),
    ]))
    p.append(path(SHIELD,fill='none',sw=9))
    return group('shield',p)

def rear_scroll():
    p=[]
    left='M310 1167 C341 1184 379 1170 420 1176 L534 1182 C578 1168 624 1143 653 1156 Q666 1161 670 1182 Q620 1234 557 1258 C490 1242 446 1249 396 1250 C359 1251 325 1265 311 1255 Q357 1236 388 1210 C345 1204 310 1195 309 1176 Z'
    # A separate, flatter right-tail variant guided by the historical print.
    # The upper tip is nearly horizontal; the lower point slopes down from the
    # raised inner fork. Retain the existing attachment beneath the ram's hoof.
    right='M1310 1169 Q1318 1144 1341 1147 C1371 1150 1405 1176 1455 1171 C1508 1175 1562 1175 1618 1177 C1595 1186 1573 1195 1550 1204 C1572 1215 1596 1227 1618 1238 C1577 1233 1540 1230 1507 1234 C1466 1241 1427 1242 1395 1232 Q1339 1212 1310 1184 Z'
    p.append(f'<defs><clipPath id="right-ribbon-tail-clip"><path d="{right}"/></clipPath></defs>')
    p.append(group('ribbon-tails',[path(left,sw=10),path(right,sw=10,id='right-ribbon-tail')]))
    h=[]
    for i,x in enumerate(range(330,526,17)):
        y=1184+max(0,(x-400)*.02)
        bottom=1251 if x<383 else 1249
        if x<390: bottom=1203+(390-x)*.06
        h.append(path(f'M{x} {y:.1f} Q{x+2} {y+8:.1f} {x+1} {min(y+24,bottom-5):.1f}',fill='none',sw=3))
        if x>392:h.append(path(f'M{x+3} 1215 Q{x+2} 1233 {x+4} 1247',fill='none',sw=3.2))
    for x in range(349,385,14):
        h.append(path(f'M{x} {1244-(x-349)*.57:.1f} L{x+2} 1251',fill='none',sw=3))
    # Curl behind each foot, with separately drawn fold and hatch texture.
    h += [path('M544 1183 Q610 1149 646 1155 Q664 1159 654 1173 Q610 1193 555 1203',fill='none',sw=7),
          path('M1318 1163 Q1340 1144 1381 1165 L1430 1181 Q1400 1193 1362 1184 Q1331 1178 1318 1163',fill='none',sw=7)]
    for i in range(8):
        x=566+i*11;y=1182-i*2.8
        h.append(path(f'M{x} {y-1:.1f} l1 21',fill='none',sw=3.8))
        h.append(path(f'M{x+7} {y+31:.1f} l1 15',fill='none',sw=3.4))
    for i in range(8):
        x=1333+i*11;y=1157+i*2.7
        h.append(path(f'M{x} {y:.1f} l2 20',fill='none',sw=3.8))
        h.append(path(f'M{x+4} {y+31:.1f} l1 19',fill='none',sw=3.4))
    # Author continuous vertical engraving for this flatter right-hand face.
    # Columns are 17 units apart. The final two columns split around the fork;
    # their ends clear the heavy contour and avoid tiny isolated tip fragments.
    right_hatch_segments=[
        (1462,1182,1231), (1479,1183,1231), (1496,1183,1228),
        (1513,1184,1226), (1530,1184,1226),
        (1547,1184,1195), (1547,1213,1226),
        (1564,1185,1191), (1564,1218,1226),
    ]
    right_h=[path(f'M{x} {top} L{x} {bottom}',fill='none',sw=3.1,
                  id=f'right-tail-hatch-{i:02d}')
             for i,(x,top,bottom) in enumerate(right_hatch_segments,1)]
    h.append('<g id="right-ribbon-tail-hatching" clip-path="url(#right-ribbon-tail-clip)">'+''.join(right_h)+'</g>')
    p.append(group('ribbon-tail-shading',h))
    p.append(group('motto-rear-folds',[
      path('M501 1214 Q515 1205 536 1209 L539 1237 Q518 1243 501 1230 Z',fill='black',sw=4),
      path('M1466 1209 Q1457 1202 1450 1203 L1448 1228 Q1458 1232 1467 1226 Z',fill='white',sw=4.5,id='right-ribbon-fold'),
    ]))
    return group('rear-scroll',p)

# A small, purpose-built, rounded Roman capital alphabet. Each glyph is drawn
# as a small set of centre-line curves, so it is editable and font-independent.
GLYPHS={
 'S': 'M25 4 C20 -1 7 -2 3 6 C-3 17 13 20 21 24 C33 30 25 42 14 41 C8 41 3 39 0 35',
 'P': 'M1 41 L1 1 L14 1 C32 0 32 23 14 23 L2 23',
 'L': 'M1 0 L1 41 L25 41',
 'E': 'M26 0 L1 0 L1 41 L26 41 M2 20 L22 20',
 'N': 'M1 41 L1 0 L29 41 L29 0',
 'D': 'M1 0 L1 41 L12 41 C39 42 38 -1 12 0 Z',
 'O': 'M15 0 C-6 -1 -6 41 15 41 C38 42 38 -1 15 0 Z',
 'R': 'M1 41 L1 1 L15 1 C33 1 32 22 15 22 L2 22 M15 22 L30 41',
 'C': 'M28 6 C13 -10 -3 6 0 24 C1 40 18 48 28 35',
 'A': 'M0 41 L15 0 L30 41 M6 27 L24 27',
 'U': 'M0 0 L0 27 C0 46 28 46 28 27 L28 0',
 'I': 'M2 0 L2 41',
}


# Fixed pose, proportions and weight of the original custom letter paths.
# Refined by bounded image comparison; the path commands remain authored.
LETTER_REFINEMENTS = {'S-516': [514.34399, 1264.02969, 4.86636, 0.83355, 0.90748, 10.11779],
 'P-547': [547.80798, 1267.2209, -2.66283, 0.81837, 0.92999, 10.32674],
 'L-578': [580.58464, 1264.14727, -15.31632, 0.79491, 0.84623, 10.93285],
 'E-605': [603.42946, 1255.02881, -29.20084, 0.76826, 0.87353, 9.89505],
 'N-638': [631.92293, 1238.04535, -33.23573, 0.91314, 0.82955, 10.84229],
 'D-673': [667.12358, 1212.8188, -34.9819, 0.78471, 0.86239, 11.17475],
 'O-707': [699.57152, 1188.09469, -29.39683, 0.88737, 0.90245, 10.63799],
 'R-742': [739.80004, 1166.35449, -19.43052, 0.80991, 0.96169, 10.40792],
 'O-1231': [1229.3122, 1158.91656, 24.12846, 0.97891, 0.92079, 9.72706],
 'C-1271': [1272.91572, 1180.69767, 30.00151, 0.93502, 0.88984, 9.91307],
 'C-1309': [1307.42063, 1203.1409, 31.86079, 0.94073, 0.86799, 9.9163],
 'A-1348': [1339.64653, 1224.53052, 33.52697, 1.10599, 0.87169, 8.66771],
 'S-1377': [1373.62444, 1247.71523, 18.94525, 0.86663, 0.89952, 9.8807],
 'U-1409': [1408.87569, 1259.044, 12.33377, 0.87144, 0.86078, 10.46444],
 'S-915': [911.48311, 1346.50564, 2.54341, 0.98966, 0.92981, 9.76071],
 'I-958': [957.74107, 1352.11079, 1.96452, 1.04795, 0.8694, 9.50975],
 'N-983': [983.82554, 1351.91772, -1.05172, 1.07634, 0.85213, 9.06094],
 'E-1037': [1036.91062, 1350.37227, -8.01167, 0.90369, 0.83526, 10.21557]}

def letter(ch,x,y,ang=0,s=1,width=8.2,xscale=1,yscale=1):
    key=f"{ch}-{int(x)}"
    if key in LETTER_REFINEMENTS:
        x,y,ang,sx,sy,width=LETTER_REFINEMENTS[key]
    else:
        sx,sy=s*xscale,s*yscale
    return f'<g id="letter-{key}" transform="translate({x} {y}) rotate({ang}) scale({sx} {sy})">'+path(GLYPHS[ch],fill='none',sw=width)+'</g>'

def front_scroll():
    p=[]
    left='M502 1213 Q486 1216 492 1244 Q500 1271 491 1297 C480 1330 523 1337 552 1333 C612 1331 670 1276 724 1243 Q761 1219 791 1217 L789 1158 Q788 1135 772 1137 C725 1140 674 1187 623 1217 Q559 1259 521 1247 Q502 1242 502 1213 Z'
    right='M1186 1156 Q1187 1130 1205 1139 C1260 1149 1316 1198 1364 1223 Q1424 1257 1462 1236 Q1480 1225 1470 1208 Q1489 1212 1481 1248 Q1473 1273 1480 1296 Q1484 1310 1460 1316 C1410 1332 1367 1308 1329 1280 Q1254 1228 1186 1214 Z'
    p.append(group('motto-side-ribbons',[path(left,sw=10),path(right,sw=10),path('M1468 1246 Q1455 1274 1469 1304',fill='none',sw=4)]))
    p.append(group('motto-splendor',[
      letter('S',516,1264,8,.98,xscale=.96),letter('P',547,1268,-6,.97,xscale=.94),
      letter('L',578,1266,-18,1,xscale=.93),letter('E',605,1253,-28,.99,xscale=.94),
      letter('N',638,1235,-33,.99,xscale=.94),letter('D',673,1213,-35,.99,xscale=.94),
      letter('O',707,1188,-30,1,xscale=.94),letter('R',742,1169,-23,1,xscale=.94),
    ]))
    p.append(group('motto-occasu',[
      letter('O',1231,1161,23,1.05),letter('C',1271,1181,29,1.02),
      letter('C',1309,1204,32,1.02),letter('A',1348,1229,32,1.02),
      letter('S',1377,1248,24,1.02),letter('U',1409,1262,10,1.06),
    ]))
    # Centre scroll folds around the point of the shield.
    p.append(group('motto-centre-folds',[
      path('M788 1291 Q807 1279 833 1290 Q858 1299 874 1295 Q875 1314 859 1320 L792 1325 Z',sw=6),
      path('M1106 1289 Q1145 1299 1169 1283 Q1189 1282 1197 1295 L1176 1325 L1127 1320 Q1114 1312 1106 1289 Z',sw=6),
    ]))
    centre='M789 1294 Q796 1287 805 1294 C855 1317 930 1332 989 1331 C1057 1331 1130 1314 1181 1290 Q1191 1284 1196 1299 Q1205 1324 1217 1345 C1228 1365 1186 1378 1154 1387 C1059 1419 940 1413 860 1396 C814 1387 773 1374 761 1360 Q754 1351 762 1338 Q778 1316 783 1301 Z'
    p.append(group('motto-centre-ribbon',[path(centre,sw=10)]))
    shade=[]
    hatch_left=[(789,1306,769,1354),(801,1312,781,1362),(813,1316,793,1367),(826,1320,807,1372),(840,1325,823,1377),(851,1330,838,1381),(857,1342,849,1383)]
    hatch_right=[(1184,1304,1202,1355),(1173,1310,1191,1361),(1162,1315,1178,1367),(1149,1320,1165,1373),(1137,1327,1151,1378),(1125,1337,1136,1381)]
    for x,y,xb,yb in hatch_left:
        shade.append(path(f'M{x} {y} C{x} {y+12} {xb+8} {yb-12} {xb+2} {yb} Q{xb} {yb+2} {xb-2} {yb-1} C{xb+2} {yb-17} {x-4} {y+9} {x} {y} Z',fill='black',stroke='none',sw=0))
    for x,y,xb,yb in hatch_right:
        shade.append(path(f'M{x} {y} C{x+4} {y+9} {xb+2} {yb-17} {xb+2} {yb-1} Q{xb} {yb+2} {xb-2} {yb} C{xb-8} {yb-12} {x} {y+12} {x} {y} Z',fill='black',stroke='none',sw=0))
    p.append(group('motto-centre-shading',shade))
    p.append(group('motto-sine',[
      letter('S',915,1347,7,1.02,9.4,yscale=.90),letter('I',958,1352,2,.99,9.5,yscale=.89),
      letter('N',983,1353,-1,1.01,8.7,xscale=1.12,yscale=.86),letter('E',1037,1351,-7,1.02,9.7,xscale=.92,yscale=.82),
    ]))
    return group('front-scroll',p)

def standalone(content,viewbox='290 255 1350 1170',width=1350,height=1170):
    return f'''<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" viewBox="{viewbox}" width="{width}" height="{height}">
{content}
</svg>'''

if __name__=='__main__':
    parts={'principal-crown':crown(),'shield':shield(),'rear-scroll':rear_scroll(),'front-scroll':front_scroll()}
    for name,content in parts.items():
        (ROOT/f'{name}.svg').write_text(content)
    (ROOT/'central-preview.svg').write_text(standalone(''.join(parts.values())))
    print('Wrote manually authored crown, shield, scroll, and lettering components.')
