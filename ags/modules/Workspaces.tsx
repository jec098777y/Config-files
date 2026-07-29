import Hyprland from "gi://AstalHyprland"
import { Gtk } from "ags/gtk4"
export default function Hyprlandf() {
  const hyprland = Hyprland.get_default();
  const dots: Gtk.Box[] = [] // Create the array
  const labels: Gtk.Label[] = [] // Create the array of labels
  function createDots() { // First draw of the dots

    for (let i = 1; i <= 5; i++) {

      const dot = new Gtk.Box({  // Create a new Box

        width_request: 40,
        height_request: 15,
        valign: Gtk.Align.CENTER,
        orientation: Gtk.Orientation.VERTICAL,


      })
      const label = new Gtk.Label({ // Create a new label
        css_classes: ["dot"],
        label: String(i),
        halign: Gtk.Align.CENTER,
        valign: Gtk.Align.CENTER,


      })
      dot.append(label) // Put the label inside the box
      dots.push(dot) // Push the box with the label inside it into the array
      labels.push(label) // Push the label into the array



    }
    refreshDots() // After drawing the dots refresh them
    checkIfAlive()
    return (dots)
  }
  function refreshDots() {
    const focused_workspace = hyprland.get_focused_workspace() // Get the current workspace (You need to do .id to get a number and not random mess)
    for (let i = 1; i <= 5; i++) {
      if (i === focused_workspace.id) { //This is the .id i was talking about
        labels[i - 1].add_css_class("active")
        let width = 25
        const interval = setInterval(() => { // the setInterval is basically: Do X every Yms, here we use it to animate the expanding workspace so it looks SMOOOOOOOOOOOOOOOOOOOOOOOOOOTH
          width++
          labels[i - 1].width_request = width
          print("IM INCREASING THE WIDTH!")
          if (width == 40) {
            clearInterval(interval)
          }
        }, 5)
      }


      else {
        if (labels[i - 1].has_css_class("active")) {


          labels[i - 1].remove_css_class("active")
          let width = 40
          const interval = setInterval(() => {
            width--
            print("IM DECREASING THE WIDTH!")
            labels[i - 1].width_request = width
            if (width == 10) {
              clearInterval(interval)
            }
          }, 5)

        }
      }


    }
  }
  function checkIfAlive() { //alive in this context means if there are any active things(clients) inside the workspace
    for (let i = 1; i <= 5; i++) {
      if (hyprland.get_workspace(i)?.get_clients()?.length > 0) {
        labels[i - 1].add_css_class("alive")
      }
      else {
        labels[i - 1].remove_css_class("alive")
      }
    }
  }
  //These hyprlands.connect's in this case mean: When property X or when you receive Y signal execute a function
  hyprland.connect(
    "notify::focused-workspace",
    refreshDots
  )
  hyprland.connect(
    "client-added",
    checkIfAlive
  )
  hyprland.connect(
    "client-moved",
    checkIfAlive
  )
  hyprland.connect(
    "client-removed",
    checkIfAlive
  )



  return (createDots())
}
