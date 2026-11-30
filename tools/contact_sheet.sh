#!/bin/bash
# usage (from engine/): bash ../tools/contact_sheet.sh <name> t1 t2 t3 t4 t5 t6 t7 t8   -> snaps/<name>.jpg
n=$1; shift; cd snaps; args=""; for t in "$@"; do args="$args -i $t.jpg"; done
ffmpeg -v error -y $args -filter_complex "[0][1][2][3][4][5][6][7]xstack=inputs=8:layout=0_0|w0_0|w0+w1_0|w0+w1+w2_0|0_h0|w0_h0|w0+w1_h0|w0+w1+w2_h0,scale=1600:-1" $n.jpg
