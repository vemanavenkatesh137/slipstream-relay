#!/bin/sh
set -eu
idea="${IDEA_HOME:-/Applications/IntelliJ IDEA CE.app/Contents}"
export JAVA_HOME="$idea/jbr/Contents/Home"
build=$(mktemp -d)
"$idea/plugins/Kotlin/kotlinc/bin/kotlinc" art/Ridge.kt -include-runtime -d "$build/ridge.jar"
"$JAVA_HOME/bin/java" -jar "$build/ridge.jar" > public/ridge.svg
