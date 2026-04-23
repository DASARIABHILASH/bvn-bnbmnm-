import {Component} from 'react'

import {
  Container,
  Container22,
  Button1,
  Heading,
  Head,
  Container33,
  Input1,
  Label,
  Label1,
  Select,
} from './styledComponents'

const fontSizesOptionsList = [
  {
    optionId: '8',
    displayText: '8',
  },
  {
    optionId: '12',
    displayText: '12',
  },
  {
    optionId: '16',
    displayText: '16',
  },
  {
    optionId: '20',
    displayText: '20',
  },
  {
    optionId: '24',
    displayText: '24',
  },
  {
    optionId: '28',
    displayText: '28',
  },
  {
    optionId: '32',
    displayText: '32',
  },
]

// Write your code here
class MemeGenerator extends Component {
  state = {
    top: '',
    bottom: '',
    url: '',
    font: fontSizesOptionsList[0].optionId,
    t: '',
    b: '',
    f: fontSizesOptionsList[0].optionId,
    u: '',
  }

  change1 = event => {
    this.setState({top: event.target.value})
  }

  change2 = event => {
    this.setState({bottom: event.target.value})
  }

  change3 = event => {
    this.setState({url: event.target.value})
  }

  font = event => {
    this.setState({font: event.target.value})
  }

  onchange = event => {
    event.preventDefault()
    const {top, url, font, bottom} = this.state
    this.setState({t: top, b: bottom, u: url, f: font})
  }

  render() {
    const {u, t, b, f} = this.state
    return (
      <Container>
        <Container22 onSubmit={this.onchange}>
          <Head>Meme Generator </Head>
          <Label htmlFor="id1">Image Url</Label>
          <Input1
            type="text"
            placeholder="Enter the Image Url"
            id="id1"
            onChange={this.change3}
          />
          <Label htmlFor="id2">Top Text</Label>
          <Input1
            type="text"
            placeholder="Enter the Top text"
            id="id2"
            onChange={this.change1}
          />

          <Label htmlFor="id3">Bottom Text</Label>
          <Input1
            type="text"
            placeholder="Enter the Botton Text"
            id="id3"
            onChange={this.change2}
          />

          <div>
            <Label1 htmlFor="id4">Font Size</Label1>
            <Select onChange={this.font} id="id4">
              {fontSizesOptionsList.map(each => (
                <option key={each.optionId} value={each.optionId}>
                  {each.displayText}
                </option>
              ))}
            </Select>
          </div>

          <Button1 type="submit">Generate</Button1>
        </Container22>
        <Container33 img={u} data-testid="meme">
          <Heading f={f}>{t}</Heading>
          <Heading f={f}>{b}</Heading>
        </Container33>
      </Container>
    )
  }
}
export default MemeGenerator
