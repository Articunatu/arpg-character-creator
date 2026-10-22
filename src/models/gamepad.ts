
export interface BaseButtons {
    rightTrigger: string;
    leftTrigger: string;
    rightShoulder: string;
    leftShoulder: string;
    faceButtonTop: string;
    faceButtonBottom: string;
    faceButtonLeft: string;
    faceButtonRight: string;
    rightStick: string;
    leftStick: string;
    dpadNorth: string;
    dpadSouth: string;
    dpadWest: string;
    dpadEast: string;
    dpadNorthWest: string;
    dpadNorthEast: string;
    dpadSouthWest: string;
    dpadSouthEast: string;
}

export interface TransformButtons extends BaseButtons {
    rightLeftTrigger: string;
    rightLeftShoulder: string;
    rightTriggerLeftShoulder: string;
    leftTriggerRightShoulder: string;
}