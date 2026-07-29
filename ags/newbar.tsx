import app from "ags/gtk4/app"
import { Astal, Gtk } from "ags/gtk4"
import style from "./style.scss"
import Gpu from "./modules/Gpu"
import Clock from "./modules/Clock"
import Hyprlandf from "./modules/Workspaces"
app.start({
  css: style,

  main() {

    const { TOP, LEFT, RIGHT } = Astal.WindowAnchor

    return (
      <window
        exclusivity={Astal.Exclusivity.EXCLUSIVE}
        visible
        anchor={TOP | LEFT | RIGHT}

      >
        <centerbox>
          <box $type="end">
            <Gpu />
            <Clock />


          </box>
          <box $type="center">


          </box>
          <box $type="start">

            {Hyprlandf()}

          </box>
        </centerbox>

      </window>
    )
  }
})

