import { composeStyles, style } from '@vanilla-extract/css';

export const pad_round = style({
    padding: 20,
    borderRadius: 5
})
const sharedPad = {
    padding: 20,
    borderRadius: 5
}

export const container = style({
    marginTop: '25%',
  border: '2px solid white',
  background: '#e7e7e7ff',
  
});

export const header = style({
    background: 'black',
    color: 'white',
    fontWeight: 700,
    fontSize: 42,
    ...sharedPad
})

const buttonBase = style({
    background: 'black',
    color: 'white',
    fontWeight: 700,
    fontSize: 20,
    ":hover":{
        backgroundColor: 'grey',
    },
})

const blue_bg= style({
    ':active':{
        backgroundColor: 'blue',
    },
})


const red_bg= style({
    ':active':{
        backgroundColor: 'red',
    },
})

export const increaseButton = style([buttonBase, pad_round, blue_bg])
export const decreaseButton = style([buttonBase, pad_round, red_bg])


export const countZero = style({
    color: 'red',
    fontSize: 28
})

export const countNormal = style({
    color: 'black',
    fontSize: 28
})