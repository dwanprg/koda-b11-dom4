const form = document.createElement("form")

//input
const inputs = [{
  label: "Siapa nama anda?", type: "text", name: "name", id: "name"
}, {
  label: "Berapa umur anda?", type: "number", name: "age", id: "age"
}]

inputs.forEach(item => {
  const div = document.createElement("div")
  const iDiv = document.createElement("div")
  const label = document.createElement("label")
  label.setAttribute("for", item.id)
  label.textContent = item.label
  iDiv.append(label)

  const input = document.createElement("input")
  input.setAttribute("type", item.type)
  input.setAttribute("name", item.name)
  input.setAttribute("id", item.id)

  div.append(iDiv, input)
  form.append(div)
})

//radio
const radio = [{
  q: "Apa jenis kelamin anda?",
  name: "gender",
  opt: [["gender-1", "l", "Laki - Laki"], ["gender-2", "p", "Perempuan"]]
}, {
  q: "Apakah anda perokok?",
  name: "smoke",
  opt: [["smoke-1", "y", "Ya"], ["smoke-2", "t", "Tidak"]]
}]
radio.forEach(group => {
  const rdiv = document.createElement("div")
  const lDiv = document.createElement("div")
  const rLabel = document.createElement("label")
  rLabel.textContent = group.q
  lDiv.append(rLabel)
  rdiv.append(lDiv)

  group.opt.forEach(([id, value, text]) => {
    const input = document.createElement("input")
    input.setAttribute("type", "radio")
    input.setAttribute("name", group.name)
    input.setAttribute("id", id)
    input.setAttribute("value", value)

    const label = document.createElement("label")
    label.setAttribute("for", id)
    label.textContent = text
    rdiv.append(input, label)
  })
  form.append(rdiv)
})

//checkbox
const cDiv = document.createElement("div")
const lDiv = document.createElement("div")
const mLabel = document.createElement("label")
mLabel.textContent = "Jika anda perokok, rokok apa yang anda pernah coba?"
lDiv.append(mLabel)
cDiv.append(lDiv)

const merk = [[
  "merk-1", "ggf", "Gudang Garam Filter"
], [
  "merk-2", "ls", "Lucky Strike"
], [
  "merk-3", "m", "Marlboro"
], [
  "merk-4", "e", "Esse"
]]

merk.forEach(([id, value, text]) => {
  const mDiv = document.createElement("div")
  const cb = document.createElement("input")
  cb.setAttribute("type", "checkbox")
  cb.setAttribute("name", "merk")
  cb.setAttribute("id", id)
  cb.setAttribute("value", value)

  const label = document.createElement("label")
  label.setAttribute("for", id)
  label.textContent = text

  mDiv.append(cb, label)
  cDiv.append(mDiv)
})
form.append(cDiv)


//button
const bDiv = document.createElement("div")
const bSubmit = document.createElement("button")
bSubmit.setAttribute("type", "submit")
bSubmit.textContent = "Submit"

const bReset = document.createElement("button")
bReset.setAttribute("type", "reset")
bReset.textContent = "Reset"

bDiv.append(bSubmit, bReset)
form.append(bDiv)

document.body.append(form)
