// Style your components here
import styled from 'styled-components'

export const Container = styled.div`
width:100vw;
height:100vh;
background-color:: #ffffff;
display:flex;
flex-direction:row;
justify-content:center;
align-items:center;
gap:30px;

`
export const Container22 = styled.form`
width:410px;
height:600px;
background-color:: #ffffff;
display:flex;
flex-direction:column;
justify-content:flex-start;
align-items:flex-start;
padding:20px;

`
export const Button1 = styled.button`
  width: 130px;
  height: 50px;
  background-color: #0b69ff;
  color: white;
  border: none;
  border-radius: 5px;
  margin-top: 20px;
`
export const Heading = styled.p`
  font-size: ${props => props.f}px;
  color: white;
  font-weight: 500;
`
export const Head = styled.h1`
  font-size: 40px;
  color: #35469c;
  font-weight: 700;
`

export const Container33 = styled.div`
  width: 550px;
  height: 490px;
  background-image: url(${props => props.img});
  background-size: cover;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
`
export const Input1 = styled.input`
  width: 390px;
  height: 45px;
  padding: 10px;
  border: 2px solid #7e858e;
  border-radius: 5px;
  margin-top: 4px;
  margin-bottom: 15px;
`

export const Select = styled.select`
  width: 390px;
  height: 45px;
  padding: 10px;
  border: 2px solid #7e858e;
  border-radius: 5px;
  margin-top: 10px;
`

export const Label = styled.label`
  font-size: 15px;
  color: #7e858e;
  font-weight: 500;
`

export const Label1 = styled.label`
  font-size: 15px;
  color: #7e858e;
  font-weight: 500;
`
