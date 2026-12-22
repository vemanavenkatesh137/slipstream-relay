import kotlin.math.*
import kotlin.random.Random

// Seeded scenery keeps the booth screen and player view identical.
fun main() {
    val rng = Random(91)
    fun path(color: String, d: String) = println("""<path fill="#$color" d="M$d Z"/>""")
    println("""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="none">""")
    for (i in 1..42) {
        val x = rng.nextInt(1600)
        val y = rng.nextInt(55,530)
        val w = rng.nextInt(30,230)
        path("ffffff66", "$x $y l$w -3 -12 3 -$w 1")
    }
    for (x in -100..1750 step 190) {
        val y = rng.nextInt(340,510) + (140*sin(x/520.0)).toInt()
        path("82c9de", "$x $y l460 445 h-880")
        path("54aacf", "$x $y l460 445 h-310 l-172 -236 40 5")
        path("fffbed", "$x $y l125 121 -72 -38 10 31 -68 -74 -55 80 6 -44 -108 96")
    }
    listOf("398eb3","19698e","103e60").forEachIndexed { layer, color ->
        val d = StringBuilder("-10 920 ")
        for (x in -10..1620 step 5) {
            val y = (550+layer*95+140*sin(x/500.0)+36*cos(x/115.0+layer)).toInt()
            val h = rng.nextInt(5,16+layer*21)
            d.append("L$x $y l-4 2 5 -$h 4 $h ")
        }
        path(color,"$d L1620 920")
    }
    println("</svg>")
}
