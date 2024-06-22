#!/usr/bin/env bash
set -e

script="$(dirname "$(readlink -f "$0")")/../main"
data=("01 1" "00:01 1" "00:00:01 1" "30 30" "00:30 30" "00:00:59 59" "09:59 599" "00:09:59 599")

for line in "${data[@]}"; do
  read -r input expected < <(echo "$line")
  result=$("$script" human_to_sec "$input")
  success=$([ $expected -eq $result ] && echo -n "✅" || echo -n "❌")
  echo -e "$success\t$input\t$expected\t$result"
done | paste -d $'\n' <(echo -e "Success\tInput\tExpected\tResult") - | grep -vE '^$' | column -t -s $'\t'
